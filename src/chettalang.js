import Lexer from './lexer.js';
import Parser from './parser.js';
import Interpreter from './interpreter.js';

class ChettaLang {
    constructor(outputCallback, inputCallback) {
        this.outputCallback = outputCallback;
        this.inputCallback = inputCallback;
    }

    run(code) {
        try {
            // Lexical analysis
            const lexer = new Lexer(code);
            const tokens = lexer.tokenize();

            // Parsing
            const parser = new Parser(tokens);
            const ast = parser.parse();

            // Interpretation
            const interpreter = new Interpreter(this.outputCallback, this.inputCallback);
            interpreter.execute(ast);

            return { success: true };
        } catch (error) {
            return { success: false, error: error.message };
        }
    }
}

export default ChettaLang;
