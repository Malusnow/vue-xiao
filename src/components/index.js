import ImageView from './imageView/index.vue';
import XtxSku from './XtxSku/index.vue';

export const componentsPlugin = {
  install(app) {
    app.component('ImageView', ImageView);
    app.component('XtxSku', XtxSku);
  }
}