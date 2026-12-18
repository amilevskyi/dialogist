<!-- Never actually mounted: the unsupported-environment story paths short-circuit
     inside host.open() before any render callback runs, but the `open()` call
     still needs a component reference to satisfy its types. -->
