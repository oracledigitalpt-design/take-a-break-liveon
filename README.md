# Take A Break · NINEBOOT | LIVEON

Demonstração independente para o brunch e café Take A Break, Carcavelos.

O site está em `dist/` e funciona num servidor HTTP estático, sem dependências de execução. Os originais ImageGen estão em `originals/`. `./optimize-assets.sh` gera os recursos WebP a partir dos originais com ImageMagick.

A sequência discreta, a proteção contra momentum e a ementa seguem a referência LIVEON em [liveon-engine-test.](https://github.com/oracledigitalpt-design/liveon-engine-test./tree/f854a6a158196a79bf402845ca63fa99d1767798). O SoundMotion direcional de 240 ms, o indicador de deslize e as fontes vêm da revisão [True Munchies V4](https://github.com/oracledigitalpt-design/true-munchies-preview/tree/6df878e58900bfeddf6fddec1b5911609cb24442).

A carta segue o [PDF oficial PT/EN](https://drive.google.com/file/d/1jv91FIyn9HvYhhgai9mU1gpGm46ip3oa/view?usp=sharing) associado ao [Linktree da marca](https://linktr.ee/takeabreakcarcavelos). A funcionalidade de demonstração abre um rascunho no WhatsApp com escolha de destinatário.

## Ementa visual REV02

A galeria cobre todos os 134 artigos das 17 categorias presentes no inventário original. As fotografias são representativas, inclusive nos casos em que os produtos variam por disponibilidade. `reuse.json` regista o acervo reutilizado. Os novos PNG são preservados em `originals/menu/` e cada ficheiro WebP corresponde ao artigo indicado em `atlas-map.json`. `catalog-assets.py` determina os limites dos atlas e exporta recortes transparentes via ImageMagick. Em `dist/` apenas são servidos os ficheiros públicos.
