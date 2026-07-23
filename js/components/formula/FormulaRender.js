export function renderFormula(formula) {
    return `<span class="formula" style="font-family: 'Times New Roman', serif; font-style: italic;">${formula}</span>`;
}

export function renderFraction(numerator, denominator) {
    return `
        <span class="fraction" style="display: inline-block; text-align: center; vertical-align: middle;">
            <span style="display: block; border-bottom: 1px solid currentColor;">${numerator}</span>
            <span style="display: block;">${denominator}</span>
        </span>
    `;
}

export function renderSquareRoot(expression) {
    return `
        <span class="sqrt" style="display: inline-block;">
            <span style="display: inline-block; border-top: 1px solid currentColor; padding-top: 1px;">
                √${expression}
            </span>
        </span>
    `;
}

export function renderPower(base, exponent) {
    return `<span>${base}<sup>${exponent}</sup></span>`;
}

export function renderSubscript(base, subscript) {
    return `<span>${base}<sub>${subscript}</sub></span>`;
}
