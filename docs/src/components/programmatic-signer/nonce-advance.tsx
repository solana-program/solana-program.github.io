import { Card, FlowArrow, CardStack } from './diagram';

export function NonceAdvanceDiagram() {
  return (
    <figure className="not-prose mx-auto my-8 max-w-2xl">
      <Card title="Check" tone="teal">
        <code>Execute</code> compares the execution message&apos;s blockhash
        field with the stored nonce and has every signature verified.
      </Card>
      <FlowArrow>all checks pass</FlowArrow>
      <Card title="Advance" tone="violet">
        Stores the next nonce, derived from the current nonce and a SHA-256 hash
        of the execution message.
      </Card>
      <FlowArrow>then, in order</FlowArrow>
      <CardStack>
        <Card title="Application instructions" tone="gray">
          Run with the privileges the execution message requests.
        </Card>
      </CardStack>
      <figcaption className="mt-4 text-sm/6 text-fd-foreground/80">
        If any application instruction fails, the nonce advance rolls back with
        it.
      </figcaption>
    </figure>
  );
}
