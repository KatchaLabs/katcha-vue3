# Katcha Vue3

Katcha Component Library for Vue3.

## Installation

You can install this library via npm with:

- `npm i @katcha/vue3`

#### Usage

- Basic:

```javascript
<script setup>
import katchaVue3 from "@katcha/vue3";

function callbackDef() {
// This function would be called after solving captcha
}
function expired_callbackDef() {
  //This function would be called after expiring
}
</script>

<template>
<div>
  <katchaVue3
    :callback="callbackDef"
    :expired_callback="expired_callbackDef"
    site_key="YOUR_SITE_KEY"
  >
  </katchaVue3>

  <!-- <katchaVue3 site_key="bdopsptc2b"></katchaVue3> -->
</div>
</template>

```

- Invisible:

```javascript
<template>
    <div>
        <katchaVue3 :callback="callbackDef" :expired_callback="expired_callbackDef" site_key="YOUR_SITE_KEY" :invisible="true" ref="widget"></katchaVue3>

        <button @click="execute">Load invisible captcha</button>
        <button @click="reset">reset invisible captcha</button>
    </div>
</template>

<script>
import katchaVue3 from "@katcha/vue3";
import { ref } from 'vue'

export default {
    components: {
        katchaVue3
    },
    setup() {
      const widget = ref(null)
      return {widget}
    },
    methods: {
        expired_callbackDef() {
            //This method would be called after expiring
        },
        callbackDef(token) {
            // This method would be called after solving captcha
            console.log('Captcha Solved with token:', token)
        },
        execute() {
            this.$refs.widget.execute();
        },
        reset() {
          this.$refs.widget.reset();
        },
    }
};
</script>
```

- Invisible with promise:

```javascript
<template>
  <div>
    <katchaVue3 :callback="callbackDef" :expired_callback="expired_callbackDef" site_key="YOUR_SITE_KEY" :invisible="true" ref="widget">               </katchaVue3>

    <button @click="execute">Load invisible captcha</button>
    <button @click="reset">reset invisible captcha</button>
  </div>
</template>

<script>
  import katchaVue3 from "@katcha/vue3";
  import { ref } from 'vue'

  export default {
    components: {
        katchaVue3
    },
    setup() {
      const widget = ref(null)
      return {widget}
    },
    methods: {
        expired_callbackDef() {
            //This method would be called after expiring
        },
        callbackDef() {
            // This method would be called after solving captcha
        },
        execute() {
            this.$refs.widget.execute().then((token) => {
                console.log("Captcha Solved! token:", token);
            });
        },
        reset() {
          this.$refs.widget.reset();
        },
      }
    };
</script>

```

## Props

| Name                | Values/Type | Required | Default                                | Description                                                                                                                                                           |
| ------------------- | ----------- | -------- | -------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| site_key            | string      | Yes      | -                                      | This is your sitekey, this allows you to load captcha. If you need a sitekey, please visit [Katcha](https://docs.katcha.eu/), and sign up to get your sitekey |
| api_url             | string      | NO       | `https://widget.katcha.eu/1/api.js` | This allows you to customize main javascript file to load katcha widget                                                                                            |
| invisible           | Boolean     | NO       | False                                  | This allows you to use invisible captcha for you forms                                                                                                                |
| lang                | string      | NO       | fa                                     | This allows you to choose language by this prop. you can choose 'en' or 'fa' for english and persion language                                                         |
| theme               | string      | NO       | light                                  | This allows you to choose theme for your widget. The themes are light and dark                                                                                        |
| color               | String      | No       | normal                                 | Color of every colored element in widget and challenge.                                                                                                               |
| callback            | Function    | NO       | null                                   | This function would be called after solving captcha                                                                                                                   |
| rendered_callback   | Function    | NO       | null                                   | This function would be called after rendering captcha                                                                                                                 |
| closed_callback     | Function    | NO       | null                                   | This function would be called after user decides to close the challenge                                                                                               |
| error_callback      | Function    | NO       | null                                   | This function would be called after error                                                                                                                             |
| reset_callback      | Function    | NO       | null                                   | This function would be called after reseting captcha                                                                                                                  |
| expired_callback    | Function    | NO       | null                                   | This function would be called after expiring                                                                                                                          |
| chlexpired_callback | Function    | NO       | null                                   | This function would be called after challange expiration                                                                                                              |

## Events

| Name    | Description                                                                 |
| ------- | --------------------------------------------------------------------------- |
| onError | If there is any issue with loading `api.js` file this event will be emitted |

## Methods

| Method    | Description                                                                                                      |
| --------- | ---------------------------------------------------------------------------------------------------------------- |
| execute() | Programmatically trigger a challenge request. You can use this, to load invisible captcha after trigger a button |
| reset()   | Reset the current challenge                                                                                      |

### How can I get a sitekey?

Sign up at [Katcha](https://docs.katcha.eu) to get your sitekey. Check [documentation](https://docs.katcha.eu) for more information.
