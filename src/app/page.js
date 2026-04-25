import Card from "@/components/Card";
import FormComponent from "@/components/Form";
import { getData } from "@/database/myData";

export default function Home() {

  const productData = getData()



  return (

    <div>

      <div className="">
        <FormComponent />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
        {
          productData.map((product, index) => <Card key={index} product={product} />)
        }

      </div>
    </div>
  );
}
