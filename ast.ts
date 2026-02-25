export type NodeType = "Program" | "NumericLiteral" | "Identifier" | "BinaryExpr" | "UnaryExpr" | "FunctionDeclaration";
export interface Stmt {
    kind: NodeType;
}

export interface Program extends Stmt {
    kind: "Program";
    body: Stmt[]
}

export interface NumericLiteral extends Stmt {
    kind: "NumericLiteral";
}

export interface Identifier extends Stmt {
    kind: "Identifier";
}

export interface BinaryExpr extends Stmt {
    kind: "BinaryExpr";
}