#!/usr/bin/expect -f
spawn ssh root@194.135.92.235
expect "password:"
send "Yvm2GAnemkb2rE93\r"
interact
