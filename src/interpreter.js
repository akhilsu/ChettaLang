// ChettaLang Interpreter - Executes the AST
class Interpreter {
    constructor(outputCallback, inputCallback) {
        this.variables = {};
        this.outputCallback = outputCallback || console.log;
        this.inputCallback = inputCallback || ((prompt) => window.prompt(prompt));
    }

    execute(ast) {
        return this.evaluateProgram(ast);
    }

    evaluateProgram(node) {
        let result = null;
        for (const statement of node.body) {
            result = this.evaluateStatement(statement);
        }
        return result;
    }

    evaluateStatement(node) {
        switch (node.type) {
            case 'PrintStatement':
                return this.evaluatePrint(node);
            case 'InputStatement':
                return this.evaluateInput(node);
            case 'VariableDeclaration':
                return this.evaluateVariableDeclaration(node);
            case 'Assignment':
                return this.evaluateAssignment(node);
            case 'IfStatement':
                return this.evaluateIf(node);
            case 'LoopStatement':
                return this.evaluateLoop(node);
            default:
                throw new Error(`Unknown statement type: ${node.type}`);
        }
    }

    evaluatePrint(node) {
        const value = this.evaluateExpression(node.expression);
        this.outputCallback(String(value));
        return value;
    }

    evaluateInput(node) {
        const prompt = this.evaluateExpression(node.prompt);
        const input = this.inputCallback(String(prompt));
        
        // Try to parse as number, otherwise return as string
        const numValue = parseFloat(input);
        return isNaN(numValue) ? input : numValue;
    }

    evaluateVariableDeclaration(node) {
        const value = this.evaluateExpression(node.value);
        this.variables[node.name] = value;
        return value;
    }

    evaluateAssignment(node) {
        const value = this.evaluateExpression(node.value);
        this.variables[node.name] = value;
        return value;
    }

    evaluateIf(node) {
        const condition = this.evaluateExpression(node.condition);
        
        if (this.isTruthy(condition)) {
            let result = null;
            for (const statement of node.consequent) {
                result = this.evaluateStatement(statement);
            }
            return result;
        } else if (node.alternate) {
            let result = null;
            for (const statement of node.alternate) {
                result = this.evaluateStatement(statement);
            }
            return result;
        }
        
        return null;
    }

    evaluateLoop(node) {
        // Initialize
        this.evaluateStatement(node.init);
        
        // Loop
        let result = null;
        while (this.isTruthy(this.evaluateExpression(node.condition))) {
            for (const statement of node.body) {
                result = this.evaluateStatement(statement);
            }
            this.evaluateStatement(node.update);
        }
        
        return result;
    }

    evaluateExpression(node) {
        switch (node.type) {
            case 'NumberLiteral':
                return node.value;
            case 'StringLiteral':
                return node.value;
            case 'BooleanLiteral':
                return node.value;
            case 'Identifier':
                if (!(node.name in this.variables)) {
                    throw new Error(`Undefined variable: ${node.name}`);
                }
                return this.variables[node.name];
            case 'BinaryExpression':
                return this.evaluateBinaryExpression(node);
            case 'InputStatement':
                return this.evaluateInput(node);
            default:
                throw new Error(`Unknown expression type: ${node.type}`);
        }
    }

    evaluateBinaryExpression(node) {
        const left = this.evaluateExpression(node.left);
        const right = this.evaluateExpression(node.right);

        switch (node.operator) {
            case 'PLUS':
                return left + right;
            case 'MINUS':
                return left - right;
            case 'MULTIPLY':
                return left * right;
            case 'DIVIDE':
                if (right === 0) throw new Error('Division by zero');
                return left / right;
            case 'EQUALS_EQUALS':
                return left === right;
            case 'NOT_EQUALS':
                return left !== right;
            case 'LT':
                return left < right;
            case 'GT':
                return left > right;
            case 'LTE':
                return left <= right;
            case 'GTE':
                return left >= right;
            default:
                throw new Error(`Unknown operator: ${node.operator}`);
        }
    }

    isTruthy(value) {
        if (value === null || value === undefined) return false;
        if (typeof value === 'boolean') return value;
        if (typeof value === 'number') return value !== 0;
        if (typeof value === 'string') return value.length > 0;
        return true;
    }
}

export default Interpreter;
