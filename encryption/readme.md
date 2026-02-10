สร้าง private.key (Private Key):
openssl genpkey -algorithm RSA -out private.key -pkeyopt rsa_keygen_bits:2048


สร้าง public.key (Public Key):
openssl rsa -pubout -in private.key -out public.key
