# `gen-snippets-variable-transformers` folder

Contains the gen variable transformers used to transform specially named variables inside a gen template into VSCode snippet variables.

## Full list of transformable variables

| Naming convention | Transformation              | Example                |
| :---------------- | :-------------------------- | :--------------------- |
| `*UpperCase`      | `{string}` => `Upper Case`  | `foobar` => `FOOBAR`   |
| `*LowerCase`      | `{string}` => `Lower Case`  | `FOOBAR` => `foobar`   |
| `*TitleCase`      | `{string}` => `Title Case`  | `foo bar` => `Foo Bar` |
| `*PascalCase`     | `{string}` => `Pascal Case` | `foo-bar` => `FooBar`  |
| `*CamelCase`      | `{string}` => `Camel Case`  | `foo-bar` => `fooBar`  |
| `*SnakeCase`      | `{string}` => `Snake Case`  | `foo-bar` => `foo_bar` |
| `*KebabCase`      | `{string}` => `Kebab Case`  | `fooBar` => `foo-bar`  |
| `storybookPath`   | Path to storybook component | `Components/Box`       |
