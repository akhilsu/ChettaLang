// ChettaLang Parser - Builds AST from tokens
class Parser {
    constructor(tokens) {
        this.tokens = tokens;
        this.position = 0;
        this.currentToken = this.tokens[this.position];
    }

    advance() {
        this.position++;
        this.currentToken = this.position < this.tokens.length ? this.tokens[this.position] : { type: 'EOF', value: null };
    }

    expect(type) {
        if (this.currentToken.type !== type) {
            throw new Error(`Expected ${type} but got ${this.currentToken.type}`);
        }
        const token = this.currentToken;
        this.advance();
        return token;
    }

    parse() {
        const statements = [];
        while (this.currentToken.type !== 'EOF') {
            statements.push(this.parseStatement());
        }
        return { type: 'Program', body: statements };
    }

    parseStatement() {
        switch (this.currentToken.type) {
            case 'PRINT':
                return this.parsePrint();
            case 'INPUT':
                return this.parseInput();
            case 'STORE':
                return this.parseVariableDeclaration();
            case 'IF':
                return this.parseIf();
            case 'LOOP':
                return this.parseLoop();
            case 'IDENTIFIER':
                return this.parseAssignment();
            default:
                throw new Error(`Unexpected token: ${this.currentToken.type}`);
        }
    }

    parsePrint() {
        this.advance(); // Skip 'para'
        this.expect('LPAREN');
        const expression = this.parseExpression();
        this.expect('RPAREN');
        return {
            type: 'PrintStatement',
            expression
        };
    }

    parseInput() {
        this.advance(); // Skip 'chodikku'
        this.expect('LPAREN');
        const prompt = this.parseExpression();
        this.expect('RPAREN');
        return {
            type: 'InputStatement',
            prompt
        };
    }

    parseVariableDeclaration() {
        this.advance(); // Skip 'sookshikku'
        const name = this.expect('IDENTIFIER').value;
        this.expect('EQUALS');
        const value = this.parseExpression();
        return {
            type: 'VariableDeclaration',
            name,
            value
        };
    }

    parseAssignment() {
        const name = this.expect('IDENTIFIER').value;
        this.expect('EQUALS');
        const value = this.parseExpression();
        return {
            type: 'Assignment',
            name,
            value
        };
    }

    parseIf() {
        this.advance(); // Skip 'aanel'
        this.expect('LPAREN');
        const condition = this.parseExpression();
        this.expect('RPAREN');
        this.expect('LBRACE');
        
        const consequent = [];
        while (this.currentToken.type !== 'RBRACE' && this.currentToken.type !== 'EOF') {
            consequent.push(this.parseStatement());
        }
        this.expect('RBRACE');

        let alternate = null;
        if (this.currentToken.type === 'ELSE') {
            this.advance();
            this.expect('LBRACE');
            alternate = [];
            while (this.currentToken.type !== 'RBRACE' && this.currentToken.type !== 'EOF') {
                alternate.push(this.parseStatement());
            }
            this.expect('RBRACE');
        }

        return {
            type: 'IfStatement',
            condition,
            consequent,
            alternate
        };
    }

    parseLoop() {
        this.advance(); // Skip 'pravarthikku'
        this.expect('LPAREN');
        
        // Variable initialization
        const init = this.parseStatement();
        
        // Condition
        const condition = this.parseExpression();
        this.expect('COMMA');
        
        // Update
        const update = this.parseAssignment();
        
        this.expect('RPAREN');
        this.expect('LBRACE');
        
        const body = [];
        while (this.currentToken.type !== 'RBRACE' && this.currentToken.type !== 'EOF') {
            body.push(this.parseStatement());
        }
        this.expect('RBRACE');

        return {
            type: 'LoopStatement',
            init,
            condition,
            update,
            body
        };
    }

    parseExpression() {
        return this.parseComparison();
    }

    parseComparison() {
        let left = this.parseAdditive();

        while (['EQUALS_EQUALS', 'NOT_EQUALS', 'LT', 'GT', 'LTE', 'GTE'].includes(this.currentToken.type)) {
            const operator = this.currentToken.type;
            this.advance();
            const right = this.parseAdditive();
            left = {
                type: 'BinaryExpression',
                operator,
                left,
                right
            };
        }

        return left;
    }

    parseAdditive() {
        let left = this.parseMultiplicative();

        while (['PLUS', 'MINUS'].includes(this.currentToken.type)) {
            const operator = this.currentToken.type;
            this.advance();
            const right = this.parseMultiplicative();
            left = {
                type: 'BinaryExpression',
                operator,
                left,
                right
            };
        }

        return left;
    }

    parseMultiplicative() {
        let left = this.parsePrimary();

        while (['MULTIPLY', 'DIVIDE'].includes(this.currentToken.type)) {
            const operator = this.currentToken.type;
            this.advance();
            const right = this.parsePrimary();
            left = {
                type: 'BinaryExpression',
                operator,
                left,
                right
            };
        }

        return left;
    }

    parsePrimary() {
        const token = this.currentToken;

        if (token.type === 'NUMBER') {
            this.advance();
            return { type: 'NumberLiteral', value: token.value };
        }

        if (token.type === 'STRING') {
            this.advance();
            return { type: 'StringLiteral', value: token.value };
        }

        if (token.type === 'TRUE') {
            this.advance();
            return { type: 'BooleanLiteral', value: true };
        }

        if (token.type === 'FALSE') {
            this.advance();
            return { type: 'BooleanLiteral', value: false };
        }

        if (token.type === 'IDENTIFIER') {
            this.advance();
            return { type: 'Identifier', name: token.value };
        }

        if (token.type === 'INPUT') {
            return this.parseInput();
        }

        if (token.type === 'LPAREN') {
            this.advance();
            const expr = this.parseExpression();
            this.expect('RPAREN');
            return expr;
        }

        throw new Error(`Unexpected token in expression: ${token.type}`);
    }
}

export default Parser;
