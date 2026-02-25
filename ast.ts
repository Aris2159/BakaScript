export type NodeType = "Program" | "NumericLiteral" | "Identifier" | "BinaryExpr" | "UnaryExpr" | "FunctionDeclaration";

//Statment DONOT RETURN A VALUE
export interface Statment {
    kind: NodeType;
}
export interface Program extends Statment {
    kind: "Program";
    body: Statment[]
}

export interface NumericLiteral extends Statment {
    kind: "NumericLiteral";
    value: number;
}

export interface Identifier extends Expr {
    kind: "Identifier";
    symbol: string;
}

export interface BinaryExpr extends Statment {
    left: Expr;
    right: Expr;
    operator: string;
}

export interface Expr extends Statment {}