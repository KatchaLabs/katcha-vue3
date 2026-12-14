import { openBlock, createElementBlock } from 'vue';

var script = {
  name: "KatchaVue3",
  props: {
    value: {},
    site_key: {},
    api_url: {
      default: "https://widget.katcha.eu/1/api.js",
    },
    invisible: {
      default: false,
    },
    callback: {
      default: false,
    },
    rendered_callback: {
      default: false,
    },
    closed_callback: {
      default: false,
    },
    error_callback: {
      default: false,
    },
    reset_callback: {
      default: false,
    },
    expired_callback: {
      default: false,
    },
    chlexpired_callback: {
      default: false,
    },
    color: {
      type: String,
      default: "normal",
    },
    lang: {
      type: String,
      default: "fa",
    },
    theme: {
      type: String,
      default: "light",
    },
  },
  data() {
    return {
      widget_id: "",
      id: "",
      loadScriptPromise: "",
    };
  },
  computed: {
    _value: {
      get() {
        return this.value;
      },
      set(v) {
        this.$emit("input", v);
      },
    },
  },
  created() {
    this.id = `katcha-widget-${this.getRandomID()}`;
  },
  methods: {
    getRandomID() {
      return (
        new Date().getTime().toString(36) + Math.random().toString(36).slice(2)
      );
    },
    setClasses(classes) {
      this.classes = classes;
    },
    resetClasses() {
      this.setClasses("");
    },
    execute() {
      return katcha.execute(this.widget_id);
    },
    reset() {
      return katcha.reset(this.widget_id);
    },
    registerCallback() {
      if (this.callback)
        window[`katcha_callback_${this.id}`] = this.callback;
      if (this.rendered_callback)
        window[`katcha_rendered_callback_${this.id}`] =
          this.rendered_callback;
      if (this.closed_callback) {
        window[`katcha_closed_callback_${this.id}`] = this.closed_callback;
      }
      if (this.error_callback)
        window[`katcha_error_callback_${this.id}`] = this.error_callback;
      if (this.reset_callback)
        window[`katcha_reset_callback_${this.id}`] = this.reset_callback;
      if (this.expired_callback)
        window[`katcha_expired_callback_${this.id}`] = this.expired_callback;
      if (this.chlexpired_callback)
        window[`katcha_chlexpired_callback_${this.id}`] =
          this.chlexpired_callback;
    },
    loadCaptcha() {
      this.registerCallback();
      this.widget_id = katcha.render(this.$refs.widget, {
        "site-key": this.site_key,
        size: this.invisible ? "invisible" : "",
        color: this.color,
        theme: this.theme,
        lang: this.lang,
        callback: this.callback ? `katcha_callback_${this.id}` : null,
        rendered_callback: this.rendered_callback
          ? `katcha_rendered_callback_${this.id}`
          : null,
        closed_callback: this.closed_callback
          ? `katcha_closed_callback_${this.id}`
          : null,
        error_callback: this.error_callback
          ? `katcha_error_callback_${this.id}`
          : null,
        reset_callback: this.reset_callback
          ? `katcha_reset_callback_${this.id}`
          : null,
        expired_callback: this.expired_callback
          ? `katcha_expired_callback_${this.id}`
          : null,
        chlexpired_callback: this.chlexpired_callback
          ? `katcha_chlexpired_callback_${this.id}`
          : null,
      });
    },
    loadScript(url) {
      if (window.katcha) {
        this.initialize();
        return;
      }
      let script = document.head.querySelector("#katcha-script");
      if (!script || !window.katchaWidgetLoading) {
        const isNew = !script;
        if (isNew) {
          script = document.createElement("script");
          script.src = url;
          script.id = "katcha-script";
          script.defer = true;
        }
        window.katchaWidgetLoading = new Promise((resolve, reject) => {
          script.addEventListener("load", resolve, { once: true });
          script.addEventListener("error", () => {
            script.remove();
            delete window.katchaWidgetLoading;
            reject(new Error("Failed to load the Katcha widget"));
          }, { once: true });
        });
        if (isNew) document.head.appendChild(script);
      }
      window.katchaWidgetLoading
        .then(() => {
          if (document.getElementById(this.id)) this.initialize();
        })
        .catch(error => this.$emit("onError", error));
    },
    initialize() {
      this.loadCaptcha();
      addEventListener(
        `katcha-token-changed-${this.widget_id}`,
        (event, v) => {
          this._value = event.detail;
        }
      );
    },
  },
  mounted() {
    this.loadScript(this.api_url);
  },
};

const _hoisted_1 = ["id"];

function render(_ctx, _cache, $props, $setup, $data, $options) {
  return (openBlock(), createElementBlock("div", {
    class: "katcha-vue",
    id: this.id,
    ref: "widget"
  }, null, 8 /* PROPS */, _hoisted_1))
}

script.render = render;
script.__file = "src/katchaVue3.vue";

export { script as default };
