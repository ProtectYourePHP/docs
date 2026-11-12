# Non-PHP files

Templates, XML, JSON or any other file can be encrypted too:

```bash
php bin/pyp encode --src=app --out=dist --data-ext=xml,tpl,twig,json
```

Read them in your (encoded) code:

```php
$xml = \Pyp\Loader::read(__DIR__ . '/config/menu.xml');

// or through the stream wrapper, e.g. for libraries that take a path
$xml = file_get_contents('pyp://' . realpath(__DIR__ . '/config/menu.xml'));
```

`pyp://` paths are transparent: encrypted data files are decrypted, plain files are passed
through unchanged, and writes go to the real file. `Loader::read()` only accepts encrypted
files - use `pyp://` when a directory mixes encrypted and plain files.

::: info
Protected **PHP** files can never be read this way - the loader only hands decrypted PHP to
`include` / `require`.
:::

## Template engines

Give the engine a loader that reads through `pyp://` (works for encrypted and plain templates). For Twig:

```php
final class PypTwigLoader extends \Twig\Loader\FilesystemLoader
{
    public function getSourceContext(string $name): \Twig\Source
    {
        $path = $this->findTemplate($name);
        return new \Twig\Source((string) file_get_contents('pyp://' . realpath($path)), $name, $path);
    }
}
```

Plain PHP templates (`.phtml`) are simply encoded as PHP (`--ext=php,phtml`).
