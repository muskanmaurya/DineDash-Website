import { Button } from "./ui/button";
import { Label } from "./ui/label";
import { Checkbox } from "./ui/checkbox";


export type FilterOptionsState={
    id:string;
    label:string;
}

const filterOptions: FilterOptionsState[]=[
    { id:"burger", label: "Burger"},
    { id:"thali" , label: "Thali"},
    { id: "biryani", label: "Biryani"},
    { id: "momos", label: "Momos"},
]

const FilterPage = () => {

  return (
    <div className="md:w-72">
        <div className="flex items-center justify-between">
            <h1 className="font-medium text-lg">Filter by cuisines</h1>
            <Button variant={"link"} >
                Reset
            </Button>
            <Checkbox/>
            <Label>
                
            </Label>
        </div>

    </div>
  )
}

export default FilterPage