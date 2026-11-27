#include<stdio.h>
    struct student
    {
    int age;
    int score;
    };
int main (){
    struct student s1;
    s1.age =20;
    s1.score =75;
    struct student *ptr =&s1;
    ptr->score =95;
    printf("s1 score %d\n",s1.score);
}

