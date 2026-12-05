---
slug: "json/json/JsonValue/items"
package: "json"
title: "JsonValue::items"
description: "The elements of an array, or the member values of an object, in document order (pair them with keys() for an object's names). Walking a whole array this way takes time linear in its length."
module: "json"
kind: "method"
name: "items"
parent: "JsonValue"
signature: "pub fn items() -> Vec<JsonValue>"
import: "use json::{JsonValue};"
origin: "package"
source: "https://github.com/ardax-corp/coil-json/blob/08aaef4ced0cbc74105e1ec6a371a670e95cb56c/src/json.coil#L503"
order: 16
---

The elements of an array, or the member values of an object, in document order (pair them with [`keys()`](/packages/json/reference/json/JsonValue/keys) for an object's names). Walking a whole array this way takes time linear in its length.

Returns an empty [`Vec`](/docs/reference/prelude/Vec) for any other value.

Called on a `JsonValue` value as `value.items(…)`.

## Returns

`Vec<JsonValue>`

## Examples

```coil
use json::{Json, JsonValue};
use tests::assert;
let v = Json::strict().decode_str("[1,2,3]").unwrap_or(JsonValue::null());
let sum = 0;
for x in v.items() {
    sum = sum + x.as_int().unwrap_or(0);
}
assert!(sum == 6);
```

## See also

- [`JsonValue::keys`](/packages/json/reference/json/JsonValue/keys)
- [`Vec`](/docs/reference/prelude/Vec)
- [`JsonValue`](/packages/json/reference/json/JsonValue): A JSON value: null, bool, int, float, string, array or object.
- [`JsonValue::null`](/packages/json/reference/json/JsonValue/null): The JSON `null` value.
- [`JsonValue::from_bool`](/packages/json/reference/json/JsonValue/from_bool): A JSON boolean (`true` or `false`).
- [`JsonValue::from_int`](/packages/json/reference/json/JsonValue/from_int): A JSON integer.
- [`JsonValue::from_float`](/packages/json/reference/json/JsonValue/from_float): A JSON float.
- [`JsonValue::from_string`](/packages/json/reference/json/JsonValue/from_string): A JSON string.
