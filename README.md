# genflag

A simple command-line tool for generating random CTF flags.

## Description

`genflag` generates flags by replacing format specifiers in a format string with random data.
Each specifier independently samples random bytes, allowing flexible flag formats for CTF challenges.

### Format Specifiers

| Specifier    | Output                                  |
|--------------|-----------------------------------------|
| `{:x}`       | Lowercase hexadecimal                   |
| `{:X}`       | Uppercase hexadecimal                   |
| `{:b64}`     | Base64 (with padding)                   |
| `{:b64-}`    | Base64 (without padding)                |
| `{:b64url}`  | Base64url (with padding)                |
| `{:b64url-}` | Base64url (without padding)             |
| `{:a}`       | Random characters from a custom alphabet |

To include literal braces in the output, wrap the specifier in double braces.
For example, `FLAG{{:x}}` produces `FLAG{<hex>}`.

## Usage

```
genflag [OPTIONS]
```

### Options

| Option                    | Default                                               | Description                                    |
|---------------------------|-------------------------------------------------------|------------------------------------------------|
| `-l`, `--length <LENGTH>` | `16`                                                  | Number of random bytes to generate             |
| `-f`, `--format <FORMAT>` | `FLAG-{{:x}}`                                         | Flag format string                             |
| `-a`, `--alphabet <ALPHABET>` | `ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789`                                      | Alphabet used by the `{:a}` specifier          |
| `-o`, `--output <FILE>`   | stdout                                                | Write the flag to a file instead of stdout     |

### Examples

Generate a flag with the default format:
```
$ genflag
FLAG-3f9a1c0b8e2d7f4a5c6b1e0d2a3f8c9b
```

Generate a flag with a custom format and length:
```
$ genflag --format "CTF{{:b64url-}}" --length 12
CTF{dGhpcyBpcyBh}
```

Generate a flag using a custom alphabet:
```
$ genflag --format "{{:a}}" --alphabet "ABCDEF0123456789" --length 8
{3F9A1C0B}
```

Write a flag directly to a file:
```
$ genflag --output flag.txt
```

## Installation

### From crates.io

```
cargo install genflag
```

### Pre-built Binaries

Pre-built executables for common platforms are available on the
[GitHub Releases page](https://github.com/zer0x64/genflag/releases).

## License

Licensed under either of the following, at your option:

- [MIT License](LICENSE-MIT)
- [Apache License, Version 2.0](LICENSE-APACHE)
