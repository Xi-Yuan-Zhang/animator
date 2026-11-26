//# sourceMappingURL=app.mjs.map
import * as $json from "../gleam_json/gleam/json.mjs";
import * as $decode from "../gleam_stdlib/gleam/dynamic/decode.mjs";
import * as $float from "../gleam_stdlib/gleam/float.mjs";
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $result from "../gleam_stdlib/gleam/result.mjs";
import * as $lustre from "../lustre/lustre.mjs";
import * as $attr from "../lustre/lustre/attribute.mjs";
import * as $effect from "../lustre/lustre/effect.mjs";
import * as $element from "../lustre/lustre/element.mjs";
import * as $html from "../lustre/lustre/element/html.mjs";
import * as $event from "../lustre/lustre/event.mjs";
import * as $builtins from "./builtins.mjs";
import * as $data from "./data.mjs";
import * as $drawing from "./drawing.mjs";
import * as $editor from "./editor.mjs";
import * as $errors from "./errors.mjs";
import * as $examples from "./examples.mjs";
import {
  Ok,
  Empty as $Empty,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
  makeError,
} from "./gleam.mjs";
import * as $parser from "./parser.mjs";
import * as $render from "./render.mjs";
import * as $shape from "./shape.mjs";

const FILEPATH = "src/app.gleam";

export class SavedDrawing extends $CustomType {
  constructor(name, source) {
    super();
    this.name = name;
    this.source = source;
  }
}
export const SavedDrawing$SavedDrawing = (name, source) =>
  new SavedDrawing(name, source);
export const SavedDrawing$isSavedDrawing = (value) =>
  value instanceof SavedDrawing;
export const SavedDrawing$SavedDrawing$name = (value) => value.name;
export const SavedDrawing$SavedDrawing$0 = (value) => value.name;
export const SavedDrawing$SavedDrawing$source = (value) => value.source;
export const SavedDrawing$SavedDrawing$1 = (value) => value.source;

export class Model extends $CustomType {
  constructor(source, code_open, shape_slider, speed, kaleidoscope, copies, angle, mirror, library, selected_drawing, output) {
    super();
    this.source = source;
    this.code_open = code_open;
    this.shape_slider = shape_slider;
    this.speed = speed;
    this.kaleidoscope = kaleidoscope;
    this.copies = copies;
    this.angle = angle;
    this.mirror = mirror;
    this.library = library;
    this.selected_drawing = selected_drawing;
    this.output = output;
  }
}
export const Model$Model = (source, code_open, shape_slider, speed, kaleidoscope, copies, angle, mirror, library, selected_drawing, output) =>
  new Model(source,
  code_open,
  shape_slider,
  speed,
  kaleidoscope,
  copies,
  angle,
  mirror,
  library,
  selected_drawing,
  output);
export const Model$isModel = (value) => value instanceof Model;
export const Model$Model$source = (value) => value.source;
export const Model$Model$0 = (value) => value.source;
export const Model$Model$code_open = (value) => value.code_open;
export const Model$Model$1 = (value) => value.code_open;
export const Model$Model$shape_slider = (value) => value.shape_slider;
export const Model$Model$2 = (value) => value.shape_slider;
export const Model$Model$speed = (value) => value.speed;
export const Model$Model$3 = (value) => value.speed;
export const Model$Model$kaleidoscope = (value) => value.kaleidoscope;
export const Model$Model$4 = (value) => value.kaleidoscope;
export const Model$Model$copies = (value) => value.copies;
export const Model$Model$5 = (value) => value.copies;
export const Model$Model$angle = (value) => value.angle;
export const Model$Model$6 = (value) => value.angle;
export const Model$Model$mirror = (value) => value.mirror;
export const Model$Model$7 = (value) => value.mirror;
export const Model$Model$library = (value) => value.library;
export const Model$Model$8 = (value) => value.library;
export const Model$Model$selected_drawing = (value) => value.selected_drawing;
export const Model$Model$9 = (value) => value.selected_drawing;
export const Model$Model$output = (value) => value.output;
export const Model$Model$10 = (value) => value.output;

export class SetCode extends $CustomType {
  constructor(text) {
    super();
    this.text = text;
  }
}
export const Msg$SetCode = (text) => new SetCode(text);
export const Msg$isSetCode = (value) => value instanceof SetCode;
export const Msg$SetCode$text = (value) => value.text;
export const Msg$SetCode$0 = (value) => value.text;

export class SetShapeSlider extends $CustomType {
  constructor(value) {
    super();
    this.value = value;
  }
}
export const Msg$SetShapeSlider = (value) => new SetShapeSlider(value);
export const Msg$isSetShapeSlider = (value) => value instanceof SetShapeSlider;
export const Msg$SetShapeSlider$value = (value) => value.value;
export const Msg$SetShapeSlider$0 = (value) => value.value;

export class SetSpeedSlider extends $CustomType {
  constructor(value) {
    super();
    this.value = value;
  }
}
export const Msg$SetSpeedSlider = (value) => new SetSpeedSlider(value);
export const Msg$isSetSpeedSlider = (value) => value instanceof SetSpeedSlider;
export const Msg$SetSpeedSlider$value = (value) => value.value;
export const Msg$SetSpeedSlider$0 = (value) => value.value;

export class ToggleKaleidoscope extends $CustomType {}
export const Msg$ToggleKaleidoscope$const = new ToggleKaleidoscope();
export const Msg$ToggleKaleidoscope = () => Msg$ToggleKaleidoscope$const;
export const Msg$isToggleKaleidoscope = (value) =>
  value instanceof ToggleKaleidoscope;

export class SetCopies extends $CustomType {
  constructor(value) {
    super();
    this.value = value;
  }
}
export const Msg$SetCopies = (value) => new SetCopies(value);
export const Msg$isSetCopies = (value) => value instanceof SetCopies;
export const Msg$SetCopies$value = (value) => value.value;
export const Msg$SetCopies$0 = (value) => value.value;

export class SetAngle extends $CustomType {
  constructor(value) {
    super();
    this.value = value;
  }
}
export const Msg$SetAngle = (value) => new SetAngle(value);
export const Msg$isSetAngle = (value) => value instanceof SetAngle;
export const Msg$SetAngle$value = (value) => value.value;
export const Msg$SetAngle$0 = (value) => value.value;

export class ToggleMirror extends $CustomType {}
export const Msg$ToggleMirror$const = new ToggleMirror();
export const Msg$ToggleMirror = () => Msg$ToggleMirror$const;
export const Msg$isToggleMirror = (value) => value instanceof ToggleMirror;

export class SelectDrawing extends $CustomType {
  constructor(name) {
    super();
    this.name = name;
  }
}
export const Msg$SelectDrawing = (name) => new SelectDrawing(name);
export const Msg$isSelectDrawing = (value) => value instanceof SelectDrawing;
export const Msg$SelectDrawing$name = (value) => value.name;
export const Msg$SelectDrawing$0 = (value) => value.name;

export class NewDrawing extends $CustomType {
  constructor(name) {
    super();
    this.name = name;
  }
}
export const Msg$NewDrawing = (name) => new NewDrawing(name);
export const Msg$isNewDrawing = (value) => value instanceof NewDrawing;
export const Msg$NewDrawing$name = (value) => value.name;
export const Msg$NewDrawing$0 = (value) => value.name;

export class ToggleCode extends $CustomType {}
export const Msg$ToggleCode$const = new ToggleCode();
export const Msg$ToggleCode = () => Msg$ToggleCode$const;
export const Msg$isToggleCode = (value) => value instanceof ToggleCode;

const default_code = "fn draw(shape_slider: Int) -> List(Path) {\n  [Path(Line(Point(0, 0), Point(100, 100)), 0, 10, 2)]\n}\n";

const open_drawing_storage_key = "animator-open-drawing";

const library_storage_key = "animator-library";

const new_drawing_value = "__new_drawing__";

/**
 * Your app's public address, once you've deployed it in Problem 13, such as
 * "https://your-username.github.io/animator/".
 */
export const public_url = "";

/**
 * Set to True if you would like your app's URL included in the course gallery.
 */
export const include_app_in_gallery = false;

/**
 * A link to your video from Problem 14, which anyone with the link can watch.
 */
export const video_url = "";

/**
 * Set to True if you would like your video included in the course gallery.
 */
export const include_video_in_gallery = false;

function source_for(library, name) {
  let $ = $list.find(library, (drawing) => { return drawing.name === name; });
  if ($ instanceof Ok) {
    let drawing = $[0];
    return drawing.source;
  } else {
    return default_code;
  }
}

function first_drawing_name(library) {
  if (library instanceof $Empty) {
    return "";
  } else {
    let drawing = library.head;
    return drawing.name;
  }
}

function example_library() {
  return $list.map(
    $examples.all,
    (drawing) => {
      let name = drawing[0];
      let source = drawing[1];
      return new SavedDrawing(name, source);
    },
  );
}

function initial_library() {
  let library = example_library();
  return [library, first_drawing_name(library)];
}

function has_drawing(library, name) {
  let $ = $list.find(library, (drawing) => { return drawing.name === name; });
  if ($ instanceof Ok) {
    return true;
  } else {
    return false;
  }
}

function saved_drawing_decoder() {
  return $decode.field(
    "name",
    $decode.string,
    (name) => {
      return $decode.field(
        "source",
        $decode.string,
        (source) => { return $decode.success(new SavedDrawing(name, source)); },
      );
    },
  );
}

function load_library() {
  let $ = $data.storage_get(library_storage_key);
  if ($ instanceof Ok) {
    let saved = $[0];
    let $1 = $json.parse(saved, $decode.list(saved_drawing_decoder()));
    if ($1 instanceof Ok) {
      let library = $1[0];
      let _block;
      let $2 = $data.storage_get(open_drawing_storage_key);
      if ($2 instanceof Ok) {
        let name = $2[0];
        _block = name;
      } else {
        _block = first_drawing_name(library);
      }
      let selected = _block;
      return [
        library,
        (() => {
          let $3 = has_drawing(library, selected);
          if ($3) {
            return selected;
          } else {
            return first_drawing_name(library);
          }
        })(),
      ];
    } else {
      return initial_library();
    }
  } else {
    return initial_library();
  }
}

export function init(_) {
  let $ = load_library();
  let library = $[0];
  let selected_drawing = $[1];
  let source = source_for(library, selected_drawing);
  return [
    new Model(
      source,
      true,
      10,
      1.0,
      false,
      6,
      0,
      false,
      library,
      selected_drawing,
      "",
    ),
    $effect.batch(
      listPrepend(
        $editor.mount(source, (var0) => { return new SetCode(var0); }),
        listPrepend(
          $effect.from((dispatch) => { return dispatch(new SetCode(source)); }),
          $List$Empty$const,
        ),
      ),
    ),
  ];
}

function run_source(shape_slider, source) {
  let $ = $parser.parse_program(source, $builtins.global_frame());
  if ($ instanceof Ok) {
    let program = $[0];
    let _pipe = $drawing.try_draw(shape_slider, program);
    return $result.map_error(_pipe, $errors.error_message);
  } else {
    return $;
  }
}

function save_library(library, selected_drawing) {
  let _block;
  let _pipe = library;
  let _pipe$1 = $json.array(
    _pipe,
    (drawing) => {
      return $json.object(
        listPrepend(
          ["name", $json.string(drawing.name)],
          listPrepend(
            ["source", $json.string(drawing.source)],
            $List$Empty$const,
          ),
        ),
      );
    },
  );
  _block = $json.to_string(_pipe$1);
  let encoded = _block;
  $data.storage_set(library_storage_key, encoded);
  return $data.storage_set(open_drawing_storage_key, selected_drawing);
}

function replace_source(library, selected_drawing, source) {
  return $list.map(
    library,
    (drawing) => {
      let $ = drawing.name === selected_drawing;
      if ($) {
        return new SavedDrawing(drawing.name, source);
      } else {
        return drawing;
      }
    },
  );
}

function parse_speed(value) {
  let $ = $float.parse(value);
  if ($ instanceof Ok) {
    return $;
  } else {
    let _pipe = $int.parse(value);
    return $result.map(_pipe, $int.to_float);
  }
}

function update_kaleidoscope(model) {
  return [
    model,
    $effect.from(
      (_) => {
        return $render.set_kaleidoscope(
          model.kaleidoscope,
          model.copies,
          model.angle,
          model.mirror,
        );
      },
    ),
  ];
}

export function update(loop$model, loop$msg) {
  while (true) {
    let model = loop$model;
    let msg = loop$msg;
    if (msg instanceof SetCode) {
      let text = msg.text;
      let library = replace_source(model.library, model.selected_drawing, text);
      let $ = run_source(model.shape_slider, text);
      if ($ instanceof Ok) {
        let paths = $[0];
        return [
          new Model(
            text,
            model.code_open,
            model.shape_slider,
            model.speed,
            model.kaleidoscope,
            model.copies,
            model.angle,
            model.mirror,
            library,
            model.selected_drawing,
            "",
          ),
          $effect.from(
            (_) => {
              let _pipe = paths;
              let _pipe$1 = $list.map(
                _pipe,
                (path) => { return $render.render_path(path, "#e8d8b0"); },
              );
              $render.set_drawing(_pipe$1);
              $render.reset_clock();
              $render.set_speed(model.speed);
              return save_library(library, model.selected_drawing);
            },
          ),
        ];
      } else {
        let msg$1 = $[0];
        return [
          new Model(
            text,
            model.code_open,
            model.shape_slider,
            model.speed,
            model.kaleidoscope,
            model.copies,
            model.angle,
            model.mirror,
            library,
            model.selected_drawing,
            msg$1,
          ),
          $effect.from(
            (_) => {
              $render.set_drawing($List$Empty$const);
              return save_library(library, model.selected_drawing);
            },
          ),
        ];
      }
    } else if (msg instanceof SetShapeSlider) {
      let value = msg.value;
      let $ = $int.parse(value);
      if ($ instanceof Ok) {
        let shape_slider = $[0];
        let $1 = run_source(shape_slider, model.source);
        if ($1 instanceof Ok) {
          let paths = $1[0];
          return [
            new Model(
              model.source,
              model.code_open,
              shape_slider,
              model.speed,
              model.kaleidoscope,
              model.copies,
              model.angle,
              model.mirror,
              model.library,
              model.selected_drawing,
              "",
            ),
            $effect.from(
              (_) => {
                let _pipe = paths;
                let _pipe$1 = $list.map(
                  _pipe,
                  (path) => { return $render.render_path(path, "#e8d8b0"); },
                );
                $render.set_drawing(_pipe$1);
                $render.reset_clock();
                return $render.set_speed(model.speed);
              },
            ),
          ];
        } else {
          let msg$1 = $1[0];
          return [
            new Model(
              model.source,
              model.code_open,
              shape_slider,
              model.speed,
              model.kaleidoscope,
              model.copies,
              model.angle,
              model.mirror,
              model.library,
              model.selected_drawing,
              msg$1,
            ),
            $effect.none(),
          ];
        }
      } else {
        return [model, $effect.none()];
      }
    } else if (msg instanceof SetSpeedSlider) {
      let value = msg.value;
      let $ = parse_speed(value);
      if ($ instanceof Ok) {
        let speed = $[0];
        return [
          new Model(
            model.source,
            model.code_open,
            model.shape_slider,
            speed,
            model.kaleidoscope,
            model.copies,
            model.angle,
            model.mirror,
            model.library,
            model.selected_drawing,
            model.output,
          ),
          $effect.from((_) => { return $render.set_speed(speed); }),
        ];
      } else {
        return [model, $effect.none()];
      }
    } else if (msg instanceof ToggleKaleidoscope) {
      return update_kaleidoscope(
        new Model(
          model.source,
          model.code_open,
          model.shape_slider,
          model.speed,
          !model.kaleidoscope,
          model.copies,
          model.angle,
          model.mirror,
          model.library,
          model.selected_drawing,
          model.output,
        ),
      );
    } else if (msg instanceof SetCopies) {
      let value = msg.value;
      let $ = $int.parse(value);
      if ($ instanceof Ok) {
        let n = $[0];
        if ((n >= 2) && (n <= 12)) {
          return update_kaleidoscope(
            new Model(
              model.source,
              model.code_open,
              model.shape_slider,
              model.speed,
              model.kaleidoscope,
              n,
              model.angle,
              model.mirror,
              model.library,
              model.selected_drawing,
              model.output,
            ),
          );
        } else {
          return [model, $effect.none()];
        }
      } else {
        return [model, $effect.none()];
      }
    } else if (msg instanceof SetAngle) {
      let value = msg.value;
      let $ = $int.parse(value);
      if ($ instanceof Ok) {
        let n = $[0];
        if ((n >= 0) && (n <= 360)) {
          return update_kaleidoscope(
            new Model(
              model.source,
              model.code_open,
              model.shape_slider,
              model.speed,
              model.kaleidoscope,
              model.copies,
              n,
              model.mirror,
              model.library,
              model.selected_drawing,
              model.output,
            ),
          );
        } else {
          return [model, $effect.none()];
        }
      } else {
        return [model, $effect.none()];
      }
    } else if (msg instanceof ToggleMirror) {
      return update_kaleidoscope(
        new Model(
          model.source,
          model.code_open,
          model.shape_slider,
          model.speed,
          model.kaleidoscope,
          model.copies,
          model.angle,
          !model.mirror,
          model.library,
          model.selected_drawing,
          model.output,
        ),
      );
    } else if (msg instanceof SelectDrawing) {
      let name = msg.name;
      let $ = name === new_drawing_value;
      if ($) {
        return [
          model,
          $effect.from(
            (dispatch) => {
              return dispatch(new NewDrawing($data.prompt_drawing_name()));
            },
          ),
        ];
      } else {
        let source = source_for(model.library, name);
        return [
          new Model(
            source,
            model.code_open,
            model.shape_slider,
            model.speed,
            model.kaleidoscope,
            model.copies,
            model.angle,
            model.mirror,
            model.library,
            name,
            model.output,
          ),
          $effect.batch(
            listPrepend(
              $effect.from((_) => { return save_library(model.library, name); }),
              listPrepend(
                $editor.mount(source, (var0) => { return new SetCode(var0); }),
                listPrepend(
                  $effect.from(
                    (dispatch) => { return dispatch(new SetCode(source)); },
                  ),
                  $List$Empty$const,
                ),
              ),
            ),
          ),
        ];
      }
    } else if (msg instanceof NewDrawing) {
      let name = msg.name;
      let $ = name === "";
      if ($) {
        return [model, $effect.none()];
      } else {
        let $1 = $list.find(
          model.library,
          (drawing) => { return drawing.name === name; },
        );
        if ($1 instanceof Ok) {
          loop$model = model;
          loop$msg = new SelectDrawing(name);
        } else {
          let library = listPrepend(
            new SavedDrawing(name, default_code),
            model.library,
          );
          return [
            new Model(
              default_code,
              model.code_open,
              model.shape_slider,
              model.speed,
              model.kaleidoscope,
              model.copies,
              model.angle,
              model.mirror,
              library,
              name,
              model.output,
            ),
            $effect.batch(
              listPrepend(
                $effect.from((_) => { return save_library(library, name); }),
                listPrepend(
                  $editor.mount(
                    default_code,
                    (var0) => { return new SetCode(var0); },
                  ),
                  listPrepend(
                    $effect.from(
                      (dispatch) => {
                        return dispatch(new SetCode(default_code));
                      },
                    ),
                    $List$Empty$const,
                  ),
                ),
              ),
            ),
          ];
        }
      }
    } else {
      return [
        new Model(
          model.source,
          !model.code_open,
          model.shape_slider,
          model.speed,
          model.kaleidoscope,
          model.copies,
          model.angle,
          model.mirror,
          model.library,
          model.selected_drawing,
          model.output,
        ),
        $effect.none(),
      ];
    }
  }
}

function view_kaleidoscope(model) {
  return $html.div(
    listPrepend($attr.class$("kaleidoscope-controls"), $List$Empty$const),
    listPrepend(
      $html.label(
        listPrepend($attr.class$("kaleidoscope-toggle"), $List$Empty$const),
        listPrepend(
          $html.input(
            listPrepend(
              $attr.type_("checkbox"),
              listPrepend(
                $attr.checked(model.kaleidoscope),
                listPrepend(
                  $event.on_click(Msg$ToggleKaleidoscope$const),
                  $List$Empty$const,
                ),
              ),
            ),
          ),
          listPrepend($html.text("Kaleidoscope"), $List$Empty$const),
        ),
      ),
      listPrepend(
        $html.label(
          listPrepend($attr.class$("control"), $List$Empty$const),
          listPrepend(
            $html.span(
              $List$Empty$const,
              listPrepend(
                $html.text("Copies: " + $int.to_string(model.copies)),
                $List$Empty$const,
              ),
            ),
            listPrepend(
              $html.input(
                listPrepend(
                  $attr.type_("range"),
                  listPrepend(
                    $attr.attribute("min", "2"),
                    listPrepend(
                      $attr.attribute("max", "12"),
                      listPrepend(
                        $attr.value($int.to_string(model.copies)),
                        listPrepend(
                          $attr.disabled(!model.kaleidoscope),
                          listPrepend(
                            $event.on_input(
                              (var0) => { return new SetCopies(var0); },
                            ),
                            $List$Empty$const,
                          ),
                        ),
                      ),
                    ),
                  ),
                ),
              ),
              $List$Empty$const,
            ),
          ),
        ),
        listPrepend(
          $html.label(
            listPrepend($attr.class$("control"), $List$Empty$const),
            listPrepend(
              $html.span(
                $List$Empty$const,
                listPrepend(
                  $html.text(("Rotation: " + $int.to_string(model.angle)) + "°"),
                  $List$Empty$const,
                ),
              ),
              listPrepend(
                $html.input(
                  listPrepend(
                    $attr.type_("range"),
                    listPrepend(
                      $attr.attribute("min", "0"),
                      listPrepend(
                        $attr.attribute("max", "360"),
                        listPrepend(
                          $attr.value($int.to_string(model.angle)),
                          listPrepend(
                            $attr.disabled(!model.kaleidoscope),
                            listPrepend(
                              $event.on_input(
                                (var0) => { return new SetAngle(var0); },
                              ),
                              $List$Empty$const,
                            ),
                          ),
                        ),
                      ),
                    ),
                  ),
                ),
                $List$Empty$const,
              ),
            ),
          ),
          listPrepend(
            $html.label(
              listPrepend(
                $attr.class$("kaleidoscope-toggle"),
                $List$Empty$const,
              ),
              listPrepend(
                $html.input(
                  listPrepend(
                    $attr.type_("checkbox"),
                    listPrepend(
                      $attr.checked(model.mirror),
                      listPrepend(
                        $attr.disabled(!model.kaleidoscope),
                        listPrepend(
                          $event.on_click(Msg$ToggleMirror$const),
                          $List$Empty$const,
                        ),
                      ),
                    ),
                  ),
                ),
                listPrepend($html.text("Alternate mirror"), $List$Empty$const),
              ),
            ),
            $List$Empty$const,
          ),
        ),
      ),
    ),
  );
}

function view_controls(model) {
  return $html.div(
    listPrepend($attr.class$("controls"), $List$Empty$const),
    listPrepend(
      $html.label(
        listPrepend($attr.class$("control"), $List$Empty$const),
        listPrepend(
          $html.span(
            $List$Empty$const,
            listPrepend(
              $html.text("Shape: " + $int.to_string(model.shape_slider)),
              $List$Empty$const,
            ),
          ),
          listPrepend(
            $html.input(
              listPrepend(
                $attr.attribute("type", "range"),
                listPrepend(
                  $attr.attribute("min", "0"),
                  listPrepend(
                    $attr.attribute("max", "100"),
                    listPrepend(
                      $attr.value($int.to_string(model.shape_slider)),
                      listPrepend(
                        $attr.attribute("data-test-id", "shape-slider"),
                        listPrepend(
                          $event.on_input(
                            (var0) => { return new SetShapeSlider(var0); },
                          ),
                          $List$Empty$const,
                        ),
                      ),
                    ),
                  ),
                ),
              ),
            ),
            $List$Empty$const,
          ),
        ),
      ),
      listPrepend(
        $html.label(
          listPrepend($attr.class$("control"), $List$Empty$const),
          listPrepend(
            $html.span(
              $List$Empty$const,
              listPrepend(
                $html.text("Speed: " + $float.to_string(model.speed)),
                $List$Empty$const,
              ),
            ),
            listPrepend(
              $html.input(
                listPrepend(
                  $attr.attribute("type", "range"),
                  listPrepend(
                    $attr.attribute("min", "-3"),
                    listPrepend(
                      $attr.attribute("max", "3"),
                      listPrepend(
                        $attr.attribute("step", "0.1"),
                        listPrepend(
                          $attr.value($float.to_string(model.speed)),
                          listPrepend(
                            $attr.attribute("data-test-id", "speed-slider"),
                            listPrepend(
                              $event.on_input(
                                (var0) => { return new SetSpeedSlider(var0); },
                              ),
                              $List$Empty$const,
                            ),
                          ),
                        ),
                      ),
                    ),
                  ),
                ),
              ),
              $List$Empty$const,
            ),
          ),
        ),
        $List$Empty$const,
      ),
    ),
  );
}

function view_library(model) {
  return $html.div(
    listPrepend($attr.class$("library"), $List$Empty$const),
    listPrepend(
      $html.label(
        listPrepend($attr.class$("library-label"), $List$Empty$const),
        listPrepend(
          $html.text("Drawing"),
          listPrepend(
            $html.select(
              listPrepend(
                $attr.attribute("data-test-id", "drawing-select"),
                listPrepend(
                  $attr.value(model.selected_drawing),
                  listPrepend(
                    $event.on_change(
                      (var0) => { return new SelectDrawing(var0); },
                    ),
                    $List$Empty$const,
                  ),
                ),
              ),
              $list.append(
                $list.map(
                  model.library,
                  (drawing) => {
                    return $html.option(
                      listPrepend(
                        $attr.value(drawing.name),
                        listPrepend(
                          $attr.selected(
                            drawing.name === model.selected_drawing,
                          ),
                          $List$Empty$const,
                        ),
                      ),
                      drawing.name,
                    );
                  },
                ),
                listPrepend(
                  $html.option(
                    listPrepend(
                      $attr.value(new_drawing_value),
                      listPrepend($attr.selected(false), $List$Empty$const),
                    ),
                    "+ New drawing…",
                  ),
                  $List$Empty$const,
                ),
              ),
            ),
            $List$Empty$const,
          ),
        ),
      ),
      $List$Empty$const,
    ),
  );
}

function view_reveal_code(model) {
  let $ = model.code_open;
  if ($) {
    return $element.none();
  } else {
    return $html.button(
      listPrepend(
        $attr.class$("icon-btn reveal-code"),
        listPrepend(
          $attr.attribute("title", "Show code"),
          listPrepend($event.on_click(Msg$ToggleCode$const), $List$Empty$const),
        ),
      ),
      listPrepend($html.text("⟩"), $List$Empty$const),
    );
  }
}

function view_anim(model) {
  return $html.div(
    listPrepend($attr.class$("canvas-area"), $List$Empty$const),
    listPrepend(
      view_reveal_code(model),
      listPrepend(
        view_library(model),
        listPrepend(
          view_controls(model),
          listPrepend(
            view_kaleidoscope(model),
            listPrepend(
              $html.canvas(
                listPrepend(
                  $attr.id("animation-canvas"),
                  listPrepend($attr.class$("canvas"), $List$Empty$const),
                ),
              ),
              listPrepend(
                $html.pre(
                  listPrepend($attr.class$("output"), $List$Empty$const),
                  listPrepend($html.text(model.output), $List$Empty$const),
                ),
                $List$Empty$const,
              ),
            ),
          ),
        ),
      ),
    ),
  );
}

export function view(model) {
  let _block;
  let $ = model.code_open;
  if ($) {
    _block = "app";
  } else {
    _block = "app code-hidden";
  }
  let app_class = _block;
  return $html.div(
    listPrepend($attr.class$(app_class), $List$Empty$const),
    listPrepend(
      $html.div(
        listPrepend($attr.class$("code-col"), $List$Empty$const),
        listPrepend($editor.view_panel(Msg$ToggleCode$const), $List$Empty$const),
      ),
      listPrepend(view_anim(model), $List$Empty$const),
    ),
  );
}

export function main() {
  let app = $lustre.application(init, update, view);
  let $ = $lustre.start(app, "#app", undefined);
  if (!($ instanceof Ok)) {
    throw makeError(
      "let_assert",
      FILEPATH,
      "app",
      495,
      "main",
      "Pattern match failed, no pattern matched the value.",
      {
        value: $,
        start: 16559,
        end: 16608,
        pattern_start: 16570,
        pattern_end: 16575
      }
    )
  }
  return undefined;
}
