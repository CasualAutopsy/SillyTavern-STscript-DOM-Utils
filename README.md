# STscript DOM Utils
A library of STscript commands for DOM retrieval and manipulation.

## Setup

### Prerequisites

Extensions:

- **Parse and Assert**: [github](https://github.com/CasualAutopsy/STLibs-Parse-and-Assert)

### Installation

1. Open the extension settings drawer in SillyTavern and click `Install extension`.
2. Paste the following link: `https://github.com/CasualAutopsy/STLibs-DOM-Utils.git`.
3. Click `Install just for me`.

## Usage

The commands provided by this library are:

- `dom-trigger`: Trigger a DOM event on an element.
- `dom-prop`: Set or get a DOM property on an element.
- `dom-value`: Set or get a DOM value on an element.

---

**`dom-trigger` Usage**

named args:

- `type`: The type of the event to trigger.

unnamed args:

- `selector`: The selector path of the element to trigger the event on.

example:

```st-script
// Trigger a click event on a check box. |
// The checkbox will be toggled, and it's state will be saved by SillyTavern. |
/dom-trigger type="click" #prefer_character_prompt |
```

---

**`dom-prop` Usage**

named args:

- `prop`: The property to set or get.
- `value`: (Optional) The value to set the property to.

unnamed args:

- `selector`: The selector path of the element to set or get the property on.

example:

```st-script
// Retrieves a checkbox's state. |
/dom-prop prop="checked" #prefer_character_prompt |

/echo {{pipe}} |

// Sets a dropbox's value. |
/dom-prop prop="value" value=0 #avatar_style |

// The new value is also sent down the pipe. |
/echo {{pipe}} |
```

---

**`dom-value` Usage**

named args:

- `value`: (Optional) The value to set the value to.

unnamed args:

- `selector`: The selector path of the element to set or get the value on.

example:

```st-script
// Retrieves a dropdown's value. |
/dom-value #avatar_style |

/echo {{pipe}} |

// Sets the author's note textarea value. |
/dom-value value="Hello world!" #extension_floating_prompt |

// The new value is also sent down the pipe. |
/echo {{pipe}} |

// For SillyTavern to actually save and use the value, |
// you must trigger an input event. |
/dom-trigger type="input" #extension_floating_prompt |
```
