# dist/ ni bitta PLATE.html fayliga yig‘adi (npm run build dan keyin)
import base64, glob, re
h = open('dist/index.html').read()
css = open(glob.glob('dist/assets/*.css')[0]).read()
js = open(glob.glob('dist/assets/*.js')[0]).read().replace('</script', '<\\/script')
for f in glob.glob('public/products/*.webp'):
    js = js.replace(f[len('public'):], 'data:image/webp;base64,' + base64.b64encode(open(f, 'rb').read()).decode())
h = re.sub(r'<script type="module"[^>]*></script>', '', h)
h = re.sub(r'<link rel="stylesheet"[^>]*>', lambda m: '<style>' + css + '</style>', h)
h = h.replace('</body>', '<script type="module">' + js + '</script></body>')
open('PLATE.html', 'w').write(h)
