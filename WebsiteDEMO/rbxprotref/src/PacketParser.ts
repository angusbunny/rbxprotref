interface RawArray {
  length: string
}
interface RawField {
  ["wire-type"]: string
  ["present-if"]: string
  unk: Boolean
  name: string
  description: string
  removed: Boolean
  array: RawArray
  fields: RawField[]
}
interface RawPacket {
  name: string,
  direction: string,
  inferred?: Boolean,
  year: string,
  id: number,
  description: string,
  fields: RawField[]
}

export interface Field {
  name: string
  type: string
  unk: Boolean
  condition: string
  description: string
  removed: Boolean
  arrayLength: string
  fields: Field[]
}

export interface Packet {
  id: number
  name: string
  inferred: Boolean
  year: string
  direction: string
  description: string
  fields: Field[]
}


const modules = import.meta.glob(['@reference/*.yaml','!@reference/ID_DUMMY_IGNORE_DEV.yaml'], 
  { eager: true, 
    import: 'default' 
  }) as Record<string, RawPacket>

function toField(raw: RawField): Field {
  return {
    name: raw.name,
    type: raw['wire-type'] ?? "Struct",
    description: raw.description,
    removed: raw.removed ?? false,
    condition: raw["present-if"],
    unk: raw.unk,
    arrayLength: raw.array?.length ?? 0,
    fields: raw.fields?.map(toField),   // recursion happens here
  }
}


function toPacket(raw: RawPacket): Packet {
  return {
    id: raw.id,
    name: raw.name,
    inferred: raw.inferred ?? false,
    year: raw.year,
    direction: raw.direction,
    description: raw.description,
    fields: raw.fields?.map(f => (toField(f))),
  }
}

export function getPacket(name: string): Packet {
  var packet = Object.entries(modules).find(function(p){return p[0].includes(name) == true})?.[1] as RawPacket;
  console.log(modules)
  console.log(packet);
  var poop = toPacket(packet);
  console.log(poop)
  return poop;
}

export function getPackets(): Packet[] {
  return Object.entries(modules).map<Packet>(function(value) {
    return toPacket(value[1]);
  })
}