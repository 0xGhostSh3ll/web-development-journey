#include <stdio.h>
int main(){
    int number =50;
    int *ptr = &number;
    *ptr =100;
    printf("number %d\n",number);
}