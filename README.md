# The website

Someone who gets a link to a recipe, and doesn't have the recipe book on their phone, sees the recipe here. It's in the link itself, behind the `#`. Browsers keep that part to themselves, so the recipe never gets to this website, and nothing is stored.

- `recipe/` is the page. It loads nothing from anywhere else.
- `recipes/privacy/` is the app's privacy policy, which the app and the Play Store lead to. It isn't in `recipe/`, because Android opens everything there in the app.
- `.well-known/assetlinks.json` tells Android phones that the app may open these links itself.
