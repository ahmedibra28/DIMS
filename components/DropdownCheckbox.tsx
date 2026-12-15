import React, { Fragment } from 'react'
import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarMenu,
  MenubarTrigger,
} from '@/components/ui/menubar'

const DropdownCheckbox = ({
  columns,
  onToggle,
}: {
  columns: { header: string; active: boolean }[]
  onToggle: (index: number, active: boolean) => void
}) => {
  return (
    <Fragment>
      <Menubar>
        <MenubarMenu>
          <MenubarTrigger className='hover:bg-accent'>Filter</MenubarTrigger>
          <MenubarContent>
            {columns.map((item, i) => (
              <MenubarCheckboxItem
                key={i}
                id={`checkbox-item-${i}`}
                onCheckedChange={active => onToggle(i, active)}
                checked={item.active}
              >
                {item.header}
              </MenubarCheckboxItem>
            ))}
          </MenubarContent>
        </MenubarMenu>
      </Menubar>
    </Fragment>
  )
}
export default DropdownCheckbox
