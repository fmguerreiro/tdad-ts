import { useCompute } from "./operations.js";

if (useCompute(3) !== 6) throw new Error("expected twice the input");
