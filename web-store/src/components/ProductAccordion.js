import React from 'react';
import * as Accordion from '@radix-ui/react-accordion';
import { ChevronDown } from 'lucide-react';

const ProductAccordion = ({ product }) => {
    return (
        <Accordion.Root
            className="w-full rounded-lg border bg-white shadow-sm"
            type="single"
            collapsible>
            <Accordion.Item value="specs" className="border-b last:border-b-0">
                <Accordion.Header className="flex">
                    <Accordion.Trigger className="group flex flex-1 items-center justify-between px-4 py-4 text-sm font-medium
                    transition-all hover:bg-gray-50 text-left">
                        Technical Specifications
                        <ChevronDown
                            className="size-4 text-gray-500 transition-transform duration-200 group-data-[state=open]:rotate-180"
                            aria-hidden/>
                    </Accordion.Trigger>
                </Accordion.Header>

                <Accordion.Content className="overflow-hidden text-sm transition-all data-[state=closed]:animate-accordion-up
                data-[state=open]:animate-accordion-down">
                    <div className="px-4 pb-4">
                        <div className="space-y-2">
                            {Object.entries(product.specs).map(([key, value]) => (
                                <div key={key} className="flex items-center justify-between border-b pb-2 last:border-b-0">
                                    <span className="font-medium">{key}</span>
                                    <span className="">{value}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </Accordion.Content>
            </Accordion.Item>
        </Accordion.Root>
    );
};

export default ProductAccordion;