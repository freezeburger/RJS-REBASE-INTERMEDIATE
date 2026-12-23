
# Pages

- SelectionPage

# Composants:

- Button
    - props: 
        - children 
        - level : 'primary', | 'secondary'
        - onClick : () => void
- Header
    - props: 
        - children 
        - showBackButton : boolean
        - onGoback : () => void
- ProductFilter
    - props: 
        - categories : string[] 
        - onChnageCategory : () => void
        - onChangeText : () => void
- ProductList
    - props: 
        - products: Object[] 
- ProductItem
    - props: 
        - item: [] 
        - selected: boolean
        - onSelect: () => void
- ProductSelectionInfo
    - props: 
        - title: string
        - price: string
- Footer
    - props: 
        - children: any


# Structure:

/ SelectionPage (DATA OWNER)
    /Header
    /ProductFilter
    /ProductList
        /ProductItem
        /Button('secondary')
    /Footer(children:
        /ProductSelectionInfo
        /Button('primary')
    )