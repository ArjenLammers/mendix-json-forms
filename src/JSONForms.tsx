import { ReactElement } from "react";
import { HelloWorldSample } from "./components/HelloWorldSample";

import { JSONFormsContainerProps } from "../typings/JSONFormsProps";
import { BUILD_NUMBER } from "./buildInfo";

import "./ui/JSONForms.css";

console.log(`[JSONForms] build ${BUILD_NUMBER}`);

export function JSONForms({ sampleText }: JSONFormsContainerProps): ReactElement {
    return <HelloWorldSample sampleText={sampleText ? sampleText : "World"} />;
}
