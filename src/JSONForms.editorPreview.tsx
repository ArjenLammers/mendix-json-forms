import { ReactElement } from "react";
import { HelloWorldSample } from "./components/HelloWorldSample";
import { JSONFormsPreviewProps } from "../typings/JSONFormsProps";

export function preview({ sampleText }: JSONFormsPreviewProps): ReactElement {
    return <HelloWorldSample sampleText={sampleText} />;
}

export function getPreviewCss(): string {
    return require("./ui/JSONForms.css");
}
