import { PEN_NAME } from '../../../shared/config';
import { readKeyed } from '../../../shared/lib/content';

export interface Person {
  slug: string;
  name: string;
  sortName?: string;
  bio?: string;
}

interface AgentRecord {
  kind: string;
  name: string;
  sortName?: string;
  bio?: string;
}

export function people(): Map<string, Person> {
  const agents = readKeyed<AgentRecord>('agents.json').map(
    ({ slug, name, sortName, bio }): Person => ({ slug, name, sortName, bio }),
  );
  return new Map([...agents, { slug: PEN_NAME.slug, name: PEN_NAME.name }].map((person) => [person.slug, person]));
}
