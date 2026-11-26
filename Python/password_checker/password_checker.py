password = input("Нууц үгээ оруулна уу: ")

score = 0
has_lower = False
has_upper = False
has_digit = False
has_special = False

# Шалгуур 1: урт
if len(password) < 8:
    print("Хэт богино байна (8-аас дээш тэмдэгт хэрэгтэй)")
else:
    score = score + 1

# Тэмдэгт бүрийг шалгах
for ch in password:
    if ch.islower():
        has_lower = True
    elif ch.isupper():
        has_upper = True
    elif ch.isdigit():
        has_digit = True
    else:
        has_special = True

# Шалгуур бүрээр оноо нэмэх
if has_lower:
    score = score + 1
else:
    print("Жижиг үсэг нэмээрэй")

if has_upper:
    score = score + 1
else:
    print("Том үсэг нэмээрэй")

if has_digit:
    score = score + 1
else:
    print("Тоо нэмээрэй")

if has_special:
    score = score + 1
else:
    print("Тусгай тэмдэгт нэмээрэй (! @ # гэх мэт)")

# Дүгнэлт
if score <= 2:
    print("Үнэлгээ: СУЛ")
elif score <= 4:
    print("Үнэлгээ: ДУНД")
else:
    print("Үнэлгээ: ХҮЧТЭЙ")