# The page behind recipe links

Someone who gets a link to a recipe, and doesn't have the recipe book on their phone, sees the recipe here. It's in the link itself, behind the `#`. Browsers keep that part to themselves, so the recipe never gets to this website, and nothing is stored.

- `recipe/` is the page. It loads nothing from anywhere else.
- `.well-known/assetlinks.json` tells Android phones that the app may open these links itself.
