import Button from './Button';
import Film from './Film';
import ProductDemo from './ProductDemo';
import RiseHeading from './RiseHeading';
import { productUrl } from '@/content/site';

export default function Product() {
  return (
    <section className="wrap ps" id="product">
      <div className="hd ps-hd">
        <RiseHeading>
          From Data to
          <br /> Decisions in Seconds
        </RiseHeading>
        <div>
          <p>Data2Insights is our own product. Ask your data in plain English, get the chart, and see the tables behind every answer.</p>
          <Button href={productUrl} label="Try Data2Insights" tone="blue" />
        </div>
      </div>
      <div className="ps-st">
        <Film name="product" label="Three teammates around a big screen, asking a question and cheering at the answer" sizes="(max-width: 1328px) 100vw, 1280px" />
        <div className="ps-sc">
          <ProductDemo />
        </div>
      </div>
    </section>
  );
}
