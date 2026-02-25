// programing language and this is the lexer for it


export enum TokenType {
  // ===== Special =====
  Illegal,
  EOF,

  // ===== Literals =====
  Identifier,
  Number,
  String,
  True,
  False,
  Null,

  // ===== Keywords =====
  Let,
  Const,
  Return,
  If,
  Else,
  While,
  For,
  Function,
  Break,
  Continue,
  Print,
  BinaryOperator,

  // ===== Arithmetic Operators =====
  Plus,           // +
  Minus,          // -
  Star,           // *
  Slash,          // /
  Percent,        // %

  // ===== Assignment Operators =====
  Equals,         // =
  PlusEquals,     // +=
  MinusEquals,    // -=
  StarEquals,     // *=
  SlashEquals,    // /=
  PercentEquals,  // %=

  // ===== Comparison Operators =====
  EqualEqual,     // ==
  NotEqual,       // !=
  Less,           // <
  LessEqual,      // <=
  Greater,        // >
  GreaterEqual,   // >=

  // ===== Logical Operators =====
  And,            // &&
  Or,             // ||
  Not,            // !

  // ===== Unary / Update =====
  Increment,      // ++
  Decrement,      // --

  // ===== Delimiters =====
  OpenParen,      // (
  CloseParen,     // )
  OpenBrace,      // {
  CloseBrace,     // }
  OpenBracket,    // [
  CloseBracket,   // ]

  // ===== Misc =====
  Comma,          // ,
  Dot,            // .
  Colon,          // :
  Semicolon,      // ;
  Arrow           // =>
}

const Keywords: Record<string, TokenType> = {
    // Variables


  Function,
  BinaryOperator,

    "baka": TokenType.Let,

    // Output
    "sugoi": TokenType.Print,

    // Conditionals
    "tsundere": TokenType.If,
    "nani": TokenType.Else,

    // Booleans
    "kawaii": TokenType.True,
    "yabai": TokenType.False,

    // Functions
    "senpai": TokenType.Function,
    "kohai": TokenType.Return,

    // Loops
    "yuri": TokenType.While,
    "yaoi": TokenType.For,

    // Loop control
    "yamete": TokenType.Break,
    "uwu": TokenType.Continue,

    "trauma": TokenType.Const,


}


export interface Token {
    VALUE: string;
    type: TokenType;
}

function token(value: string, type: TokenType): Token {
    return { VALUE: value, type: type }
}

function isalpha(src: string){
    return src.toUpperCase() != src.toLowerCase();
}

function isskipable(str: string) {
    return str == " " || str == "\n" || str == "\t";
}

function isint (str: string){
    const c = str.charCodeAt(0);
    const bounds = ["0".charCodeAt(0), "9".charCodeAt(0)];
    return c >= bounds[0] && c <= bounds[1];

}



export function tokenize(sourceCode: string): Token[] {
    const tokens = new Array<Token>();
    const src = sourceCode.split("");

    // Build each token until end of the file
    while (src.length > 0) {

        if (src[0] == "(") {
            tokens.push(token(src.shift()!, TokenType.OpenParen));
        } 
        
        else if (src[0] == ")") {
            tokens.push(token(src.shift()!, TokenType.CloseParen));
        } 
        
        else if (src[0] == "+" || src[0] == "-" || src[0] == "*" || src[0] == "/") {
            tokens.push(token(src.shift()!, TokenType.BinaryOperator));
        } 
        
        else if (src[0] == "=") {
            tokens.push(token(src.shift()!, TokenType.Equals)); 
        }

        else {
            // Handle multi-character tokens (identifiers and numbers)
         
            // Build number token
            if (isint(src[0])) {
                let num = "";
                while (src.length > 0 && isint(src[0])) {
                    num += src.shift()!;
                }
                tokens.push(token(num, TokenType.Number));

            } 
            
            else if (isalpha(src[0])) {
                let ident = "";
                while (src.length > 0 && isalpha(src[0])) {
                    ident += src.shift();
                }

                // check for reserved keywords
                const reserved = Keywords[ident];
                if (reserved == undefined) {
                tokens.push(token(ident, TokenType.Identifier));
                } 
                else {
                    tokens.push(token(ident, reserved));
                }

                tokens.push(token(ident, TokenType.Identifier));
            }

            else if (isskipable(src[0])) {
                src.shift(); // SKIP THE CURRNT CHARACTER DO NOT TOCUCH THE TOKENS
            }

            else {
                console.log("I don't see that character in the source bruh: ", src[0]);
                Deno.exit(1); // exit only after reporting
            }

        }

        //return tokens;
    }
return tokens;
}


const source = await Deno.readTextFile("./test.txt");
for (const token of tokenize(source)) {
    console.log(token);
}