
#include <stdio.h>
#include <sys/socket.h>
#include <unistd.h>

int main() {
    int sockfd;

    sockfd = socket(AF_INET, SOCK_STREAM, 0);

    if (sockfd == -1) {
        printf("Socket aldaa\n");
    } else {
        printf("Amjiltai socket uuslee\n");
    }

    close(sockfd);

    return 0;
}
