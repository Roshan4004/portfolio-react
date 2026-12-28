// Blocks that every project file can use without importing them
import Part from './Part.astro';
import Columns from './Columns.astro';
import Steps from './Steps.astro';
import Events from './Events.astro';
import Flow from './Flow.astro';
import Layers from './Layers.astro';
import Picture from './Picture.astro';

export const blocks = { Part, Columns, Steps, Events, Flow, Layers, img: Picture };
