const { chromium, devices } = require('playwright');
const assert = require('node:assert/strict');
const base = process.argv[2] || 'http://127.0.0.1:8147/';
const output = process.env.TAB_QA_OUTPUT;
const full = process.env.TAB_FULL_QA === '1';

(async () => {
  const browser = await chromium.launch({executablePath:process.env.TAB_CHROMIUM, args:['--no-sandbox','--disable-dev-shm-usage']});
  try {
    for (const [mode, device] of [['desktop',{viewport:{width:1440,height:900}}], ['mobile',devices['iPhone 13']]]) {
      const page = await browser.newPage(device);
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      page.on('response', r => {
        if (full && r.url().startsWith(base) && r.status() >= 400 && !r.url().endsWith('favicon.ico')) errors.push(r.url());
      });
      await page.goto(base, {waitUntil:'domcontentloaded'});
      await page.locator('#start').waitFor();
      await page.locator('.cover-pancakes').evaluate(img=>img.decode());
      assert.equal(await page.locator('.cover-layer').count(),5);
      assert.ok(await page.locator('.cover-pancakes').evaluate(el=>el.getAnimations().some(a=>a.animationName==='cover-drift')));
      await page.evaluate(() => document.fonts.ready);
      assert.equal(await page.title(), 'Take A Break — A pausa perfeita');
      if (output) await page.screenshot({path:`${output}/${mode}-cover.png`});
      await page.locator('#start').click();
      await page.locator('[data-art="pancakes"]').waitFor();
      assert.equal(await page.locator('.scene').count(),4);
      await page.getByRole('button',{name:'Break Burger',exact:true}).click();
      await page.locator('[data-art="burger"]').waitFor();
      await page.locator('[data-art="burger"] .scene-hero').evaluate(img=>img.decode());
      if(output) { await page.waitForTimeout(1000); await page.screenshot({path:`${output}/${mode}-scene.png`}); }
      await page.getByRole('button',{name:'Abrir ementa',exact:true}).click();
      await page.locator('#menu').waitFor();
      await page.getByRole('link',{name:'Ver ementa completa',exact:true}).click();
      await page.locator('.gallery-hero').evaluate(img=>img.decode());
      await page.waitForFunction(()=>document.querySelector('.gallery-cover').getBoundingClientRect().top < 115);
      if (output) await page.screenshot({path:`${output}/${mode}-gallery.png`});
      assert.equal(await page.locator('.full-menu-category').count(),17);
      assert.equal(await page.locator('.full-menu-list li').count(),134);
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth+1));
      const links = page.locator('#full-menu-nav');
      await links.getByRole('link',{name:'Toppings',exact:true}).click();
      await page.waitForFunction(()=>location.hash==='#categoria-3');
      const add = page.getByRole('button',{name:'Adicionar Mel',exact:true});
      await add.click();
      await page.getByRole('button',{name:'Carrinho, 1 artigo'}).click();
      await page.getByRole('button',{name:'Adicionar uma unidade de Mel'}).click();
      await page.getByRole('button',{name:'Ver talão animado'}).click();
      const paper=page.locator('.liveon-receipt');
      await paper.waitFor();
      assert.match(await paper.locator('.lr-items').innerText(),/2 × Mel/);
      assert.match(await paper.locator('.lr-total').innerText(),/3,00/);
      assert.ok(await paper.locator('.lr-paper').evaluate(el=>el.getAnimations().some(a=>a.animationName==='lr-print')));
      const whatsapp=await paper.getByRole('link',{name:'Preparar no WhatsApp'}).getAttribute('href');
      assert.match(decodeURIComponent(whatsapp),/2 × Mel/);
      if (output){await page.waitForTimeout(1150);await page.screenshot({path:`${output}/${mode}-receipt.png`});}
      await paper.getByRole('button',{name:'Voltar à seleção'}).click();
      await page.locator('#cart').waitFor();
      await page.getByRole('button',{name:'Fechar carrinho'}).click();
      await page.reload({waitUntil:'domcontentloaded'});
      await page.getByRole('button',{name:'Carrinho, 2 artigos'}).waitFor();
      if(mode==='desktop' && full){
        const images=await page.locator('.full-menu-image img').evaluateAll(nodes=>nodes.map(img=>img.getAttribute('src')));
        assert.equal(new Set(images).size,134);
        for (let i=0;i<images.length;i+=8) await Promise.all(images.slice(i,i+8).map(async path=>{
          const response=await page.request.get(new URL(path,base).href);
          assert.ok(response.ok(),`${response.status()} ${path}`);
          assert.match(response.headers()['content-type'],/^image\/webp/);
        }));
      }
      assert.deepEqual(errors,[]);
      console.log(mode,'cover, four scenes, categories, basket, persistence, animated receipt and WhatsApp draft passed');
      await page.close();
    }
  } finally { await browser.close(); }
})().catch(error=>{console.error(error);process.exitCode=1;});
