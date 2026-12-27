#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
mkdir -p dist/assets
output=dist/assets

magick originals/cover.png -resize '1620x>' -strip -quality 83 "$output/cover.webp"
magick originals/cover.png -gravity east -crop '68%x100%+0+0' +repage -resize '900x>' -strip -quality 82 "$output/cover-mobile.webp"

for product in pancakes tartare latte; do
  magick "originals/$product.png" -trim +repage -resize '900x900>' -bordercolor none -border 12 -strip -quality 86 "$output/$product.webp"
done

tile() {
  local asset="$1" size="$2" source="$3"
  magick "$source" -crop "$size" +repage -fuzz 4% -trim +repage -bordercolor none -border 4 -strip -quality 87 "$output/$asset.webp"
}

tile burger '384x465+1152+0' originals/food-and-ingredients.png
tile berries '384x545+0+479' originals/food-and-ingredients.png
tile avocado '384x545+384+479' originals/food-and-ingredients.png
tile beet '384x545+768+479' originals/food-and-ingredients.png
tile raspberry '384x545+1152+479' originals/food-and-ingredients.png

read -r width height < <(magick identify -format '%w %h\n' originals/sprouts-and-ginger.png)
tile sprouts "$((width / 2))x${height}+0+0" originals/sprouts-and-ginger.png
tile ginger "$((width / 2))x${height}+$((width / 2))+0" originals/sprouts-and-ginger.png

for size in 192 512; do
  magick originals/take-a-break-logo.png -fuzz 5% -trim +repage -resize "$((size * 60 / 100))x" -background '#fff' -gravity center -extent "${size}x${size}" -strip "$output/icon-$size.png"
done
magick "$output/icon-192.png" -resize 96x96 -strip -quality 87 "$output/brand.webp"
