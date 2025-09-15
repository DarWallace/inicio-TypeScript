

export interface Passanger {
    name: string;
    children?: String[];

}{}

const passanger1: Passanger= {
    name: 'Joaquin',
}
const passanger2: Passanger= {
    name: 'Mar',
    children: ['Santiago','Adela'],
}

const returnChildrenNumber =(passanger:Passanger): number=>{
    const howManyChildren=passanger.children?.length || 0;
    //const howManyChildren=passanger.children!.length;
    console.log(passanger.name,howManyChildren);
    return howManyChildren;
    
}
returnChildrenNumber(passanger1);
returnChildrenNumber(passanger2);