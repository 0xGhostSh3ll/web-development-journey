#include<stdio.h>

    struct computer
    {
        int ram;
        int storage;
        int price;
    };
int main (){
    struct computer pc1;
    pc1.ram =16;
    pc1.storage=256;
    pc1.storage=2000;
    printf("Ram: %d\n", pc1.ram);
    printf("Storage: %d\n",pc1.storage);
    printf("Price: %d\n",pc1.price);
    
}
    
