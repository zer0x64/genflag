# Genflag for VS Code

Generate random cryptographically secure flags directly in your editor at the cursor's location.

## Features

- **Context Menu Integration**: Right-click anywhere in the editor and select **Generate Flag**.
- **Multi-cursor Support**: Generates a unique random flag for each cursor position if multiple selections exist.
- **Support for Multiple Formats**: Supports placeholders for Hex, Base64, Base64Url, and Custom Alphabet mappings.

### Supported Placeholders

| Placeholder | Description | Example Output (for 16-byte length) |
|-------------|-------------|-------------------------------------|
| `{:x}` | Lowercase Hexadecimal representation | `c0de4b32a93fa2840d21bbcf594f83b2` |
| `{:X}` | Uppercase Hexadecimal representation | `C0DE4B32A93FA2840D21BBCF594F83B2` |
| `{:b64}` | Standard Base64 representation | `wN5LMqk/ooQNIbvP1U+Dsg==` |
| `{:b64-}` | Base64 representation (no padding) | `wN5LMqk/ooQNIbvP1U+Dsg` |
| `{:b64url}` | Standard Base64Url representation | `wN5LMqk_ooQNIbvP1U-Dsg==` |
| `{:b64url-}` | Base64Url representation (no padding) | `wN5LMqk_ooQNIbvP1U-Dsg` |
| `{:a}` | Standard character mapping from a custom alphabet | `Ndu7YjK39P01Lmsq` |

## Extension Settings

You can customize the generated flag by navigating to **Settings (Ctrl+,)** and searching for `Genflag`:

- `genflag.format`: The flag template. (e.g. `flag{{:x}}` for standard CTF flags like `flag{hex_value}`).
- `genflag.length`: Number of cryptographically secure random bytes to generate (default: `16`).
- `genflag.alphabet`: The character alphabet used for the `{:a}` placeholder (default: alphanumeric).

## Requirements

No external dependencies are required. This extension runs natively in VS Code.

## License

MIT
