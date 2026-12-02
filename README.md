# Three.js x GLSL: Shader Effects for Creative Coding — Example Code

Runnable examples for the book *Three.js x GLSL: Shader Effects for Creative Coding* by Shunsuke Ito.

Every code listing in the book has a matching HTML file here, organized by chapter and section. Open one, then start changing numbers.

## Running the examples

The examples need no build step, but they must be served from a local web server (browsers block textures and ES modules on `file://` pages).

```sh
git clone https://github.com/shun-webdesign/threejs-glsl-shader-examples.git
cd threejs-glsl-shader-examples
npx serve
```

Open the address that `serve` prints and pick an example from `index.html`. Any static server works, for example `python3 -m http.server`.

Three.js r187 is loaded from a CDN (jsDelivr), so you need an internet connection.

## Layout

```
index.html            list of all examples
shared/stage.js       the usual Three.js setup: scene, camera, renderer, render loop, resize
shared/style.css      styles for the info panel
assets/               images used in Chapter 10
chapter-01/ ...       one HTML file per example, named after its section (e.g. 4-3-uv-distortion.html)
```

The book's listings focus on the material and the shaders. `shared/stage.js` provides the setup around them, as described in section 1-4. Each example file contains its shaders in full, so you can read and edit one file at a time.

## Differences from the book's listings

- Every example in Chapter 10 marks its images as sRGB and ends the fragment shader with `#include <colorspace_fragment>`, the accurate approach explained in section 10-4. The listings in 10-1 through 10-3 leave both out for simplicity; the result looks the same.
- Some examples add a little display code (for example, coloring a surface by its UVs so its shape is visible). These lines are marked with comments.

## License

The code and images in this repository are released under the MIT License. See [LICENSE](LICENSE).
