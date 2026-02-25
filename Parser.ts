import{Statment,  Program, NumericLiteral, Identifier, BinaryExpr} from "./ast.ts";
import{TokenType, Token, tokenize} from "./lexer.ts"

export default class Parser{

    private token: Token[] = [];


    public produceAST (sourceCode: string): Program {


        const program: Program ={
            kind: "Program",
            body:[],
        }

        return program;

    }

}