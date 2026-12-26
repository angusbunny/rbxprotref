export function wireTypeKind(type: string): string {
    if(type == undefined)
        return "NIGGER"
    if(type == "TYPE")
        return ""
    if(type.includes("FixedString"))
        return "fixedstring";
    if(type.includes("VarInt"))
        return "varint";
    if(type.includes("Bool"))
        return "bool";
    if(type.includes("VarString"))
        return "varstring";
    if(type.includes("PropDirtySet"))
        return "propdirtyset";
    if(type.includes("SharedStrings"))
        return "sharedstrings";
    if(type.includes("CFrame"))
        return "cframe";
    if(type.includes("Value"))
        return "value";
    if(type.includes("NetAsset"))
        return "netasset";
    if(type.includes("Instance"))
        return "instance";
    if(type.includes("u64") || type.includes("s64"))
        return "u64";
    if(type.includes("u32") || type.includes("s32"))
        return "u32";
    if(type.includes("u16") || type.includes("s16"))
        return "u16";
    if(type.includes("u8") || type.includes("s8"))
        return "u8";
    if(type.includes("float"))
        return "float";
    if(type.includes("Vector3"))
        return "vector3";
    if(type.includes("Vector2"))
        return "vector2";

    if(type.includes("Struct"))
        return "struct";

    throw new Error(`Penis type kind: ${type}`);
}

export function wireTypeSize(type: string): string {
    if(type == undefined)
        return "NIGGER"
    if(type.includes("VarInt"))
        return "1-10";
    if(type.includes("Instance"))
        return "4-8";
    if(type.includes("FixedString"))
        return "4+";
    if(type.includes("Bool"))
        return "1";
    if(type.includes("VarString"))
        return "1+";
    if(type.includes("PropDirtySet"))
        return "2+";
    if(type.includes("SharedStrings"))
        return "0+";
    if(type.includes("Value"))
        return "1+";
    if(type.includes("NetAsset"))
        return "4+";
    if(type.includes("CFrame"))
        return "1+";
    if(type.includes("u64") || type.includes("s64"))
        return "8";
    if(type.includes("u32") || type.includes("s32"))
        return "4";
    if(type.includes("u16") || type.includes("s16"))
        return "2";
    if(type.includes("u8") || type.includes("s8"))
        return "1";
    if(type.includes("float"))
        return "4";
    if(type.includes("Vector3"))
        return "12";
    if(type.includes("Vector2"))
        return "8";

    if(type.includes("Struct"))
        return "";
    
    throw new Error(`Penis type size: ${type}`);
}