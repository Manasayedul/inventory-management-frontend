import { useEffect, useRef } from "react";
import JsBarcode from "jsbarcode";

function BarcodeGenerator({ value }) {

    const barcodeRef = useRef(null);

    useEffect(() => {
        if (value) {
            JsBarcode(barcodeRef.current, value, {
                format: "CODE128",
                width: 2,
                height: 60,
                displayValue: true
            });
        }
    }, [value]);

    return (
        <svg ref={barcodeRef}></svg>
    );
}

export default BarcodeGenerator;