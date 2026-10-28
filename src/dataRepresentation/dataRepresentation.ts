/**
 *  Power BI Visualizations
 *
 *  Copyright (c) Microsoft Corporation
 *  All rights reserved.
 *  MIT License
 *
 *  Permission is hereby granted, free of charge, to any person obtaining a copy
 *  of this software and associated documentation files (the ""Software""), to deal
 *  in the Software without restriction, including without limitation the rights
 *  to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 *  copies of the Software, and to permit persons to whom the Software is
 *  furnished to do so, subject to the following conditions:
 *
 *  The above copyright notice and this permission notice shall be included in
 *  all copies or substantial portions of the Software.
 *
 *  THE SOFTWARE IS PROVIDED *AS IS*, WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 *  IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 *  FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 *  AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 *  LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 *  OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
 *  THE SOFTWARE.
 */

import powerbi from "powerbi-visuals-api";
import { IMargin } from "powerbi-visuals-utils-svgutils";

import {
    IDataRepresentationSeries,
    IDataRepresentationSeriesGroup,
} from "./dataRepresentationSeries";

import { Settings } from "../settings/settings";
import { IDataRepresentationX } from "./dataRepresentationAxis";
import { IDataRepresentationZoom } from "./dataRepresentationZoom";

export interface IDataRepresentation {
    series: IDataRepresentationSeries[];
    sortedSeries: IDataRepresentationSeries[];
    groups: IDataRepresentationSeriesGroup[];
    viewport: powerbi.IViewport;
    settings: Settings;
    variance: number[];
    variances: number[][];
    margin: IMargin;
    x: IDataRepresentationX;
    locale: string;
    isGrouped?: boolean;
    // The range each zoom slider keeps. Held by the visual across renders rather
    // than persisted, so it behaves like the zoom of the built in visuals
    zoom: IDataRepresentationZoom;
}
