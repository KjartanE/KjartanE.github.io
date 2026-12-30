# The website

Someone who gets a link to a recipe, and doesn't have the recipe book on their phone, sees the recipe here. It's in the link itself, behind the `#`. Browsers keep that part to themselves, so the recipe never gets to this website, and nothing is stored.

- `recipe/` is the page. It loads nothing from anywhere else.
- `recipes/privacy/` is the app's privacy policy, which the app and both stores lead to. It isn't in `recipe/`, because Android opens everything there in the app.
- `recipes/help/` has answers to questions, and an address to write to. The app's settings lead to it, and so does its page in the App Store.
- `recipes/waffles/` is a recipe of our own, to try how the app gets a recipe from a web page. Apple's reviewers get its address.
- `.well-known/assetlinks.json` tells Android phones that the app may open these links itself.
