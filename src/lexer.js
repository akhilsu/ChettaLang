// ChettaLang Lexer - Tokenizes ChettaLang code
class Lexer {
    constructor(code) {
        this.code = code;
        this.position = 0;
        this.currentChar = this.code[this.position];
        
        // ChettaLang keywords mapping to Malayalam-inspired terms
        this.keywords = {
            'para': 'PRINT',           // say/tell (print)
            'chodikku': 'INPUT',       // ask (input)
            'sookshikku': 'STORE',     // store (variable declaration)
            'aanel': 'IF',             // if
            'allengil': 'ELSE',        // else/otherwise
            'ennaal': 'THEN',          // then
            'theeroo': 'END',          // end/finish
            'pravarthikku': 'LOOP',    // work/run (loop)
            'vare': 'TO',              // until/to
            'mukhyanam': 'MAIN',       // important/main
            'kodukku': 'RETURN',       // give (return)
            'sheriyaano': 'CONDITION', // is it correct? (condition)
            'aayi': 'EQUALS',          // became (assignment)
            'koodi': 'PLUS',           // addition
            'kalanju': 'MINUS',        // subtraction
            'thavana': 'MULTIPLY',     // times
            'vaagiyathu': 'DIVIDE',    // divided
            'sathyam': 'TRUE',         // truth
            'asathyam': 'FALSE',       // false
            'onnum_alla': 'NULL',      // nothing
            'thanne': 'SELF'           // itself
        };
    }

    advance() {
        this.position++;
        this.currentChar = this.position < this.code.length ? this.code[this.position] : null;
    }

    skipWhitespace() {
        while (this.currentChar && /\s/.test(this.currentChar)) {
            this.advance();
        }
    }

    skipComment() {
        if (this.currentChar === '#') {
            while (this.currentChar && this.currentChar !== '\n') {
                this.advance();
            }
        }
    }

    readNumber() {
        let num = '';
        while (this.currentChar && /[0-9.]/.test(this.currentChar)) {
            num += this.currentChar;
            this.advance();
        }
        return parseFloat(num);
    }

    readString() {
        let str = '';
        const quote = this.currentChar;
        this.advance(); // Skip opening quote

        while (this.currentChar && this.currentChar !== quote) {
            if (this.currentChar === '\\') {
                this.advance();
                if (this.currentChar === 'n') str += '\n';
                else if (this.currentChar === 't') str += '\t';
                else str += this.currentChar;
            } else {
                str += this.currentChar;
            }
            this.advance();
        }

        this.advance(); // Skip closing quote
        return str;
    }

    readIdentifier() {
        let id = '';
        while (this.currentChar && /[a-zA-Z0-9_]/.test(this.currentChar)) {
            id += this.currentChar;
            this.advance();
        }
        return id;
    }

    getNextToken() {
        while (this.currentChar) {
            if (/\s/.test(this.currentChar)) {
                this.skipWhitespace();
                continue;
            }

            if (this.currentChar === '#') {
                this.skipComment();
                continue;
            }

            if (/[0-9]/.test(this.currentChar)) {
                return { type: 'NUMBER', value: this.readNumber() };
            }

            if (this.currentChar === '"' || this.currentChar === "'") {
                return { type: 'STRING', value: this.readString() };
            }

            if (/[a-zA-Z_]/.test(this.currentChar)) {
                const id = this.readIdentifier();
                const type = this.keywords[id] || 'IDENTIFIER';
                return { type, value: id };
            }

            // Operators and special characters
            const char = this.currentChar;
            this.advance();

            switch (char) {
                case '(': return { type: 'LPAREN', value: char };
                case ')': return { type: 'RPAREN', value: char };
                case '{': return { type: 'LBRACE', value: char };
                case '}': return { type: 'RBRACE', value: char };
                case '[': return { type: 'LBRACKET', value: char };
                case ']': return { type: 'RBRACKET', value: char };
                case ',': return { type: 'COMMA', value: char };
                case '+': return { type: 'PLUS', value: char };
                case '-': return { type: 'MINUS', value: char };
                case '*': return { type: 'MULTIPLY', value: char };
                case '/': return { type: 'DIVIDE', value: char };
                case '=': 
                    if (this.currentChar === '=') {
                        this.advance();
                        return { type: 'EQUALS_EQUALS', value: '==' };
                    }
                    return { type: 'EQUALS', value: char };
                case '!':
                    if (this.currentChar === '=') {
                        this.advance();
                        return { type: 'NOT_EQUALS', value: '!=' };
                    }
                    return { type: 'NOT', value: char };
                case '<':
                    if (this.currentChar === '=') {
                        this.advance();
                        return { type: 'LTE', value: '<=' };
                    }
                    return { type: 'LT', value: char };
                case '>':
                    if (this.currentChar === '=') {
                        this.advance();
                        return { type: 'GTE', value: '>=' };
                    }
                    return { type: 'GT', value: char };
                case '\n': return { type: 'NEWLINE', value: char };
                default: return { type: 'UNKNOWN', value: char };
            }
        }

        return { type: 'EOF', value: null };
    }

    tokenize() {
        const tokens = [];
        let token = this.getNextToken();

        while (token.type !== 'EOF') {
            if (token.type !== 'NEWLINE') { // Skip newlines in token stream
                tokens.push(token);
            }
            token = this.getNextToken();
        }

        tokens.push(token); // Add EOF token
        return tokens;
    }
}

export default Lexer;
