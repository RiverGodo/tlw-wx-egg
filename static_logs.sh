#!/bin/bash
logs=$1
echo "图书扫码页打开次数"
for i in `ls logs/tlw-wx-egg-web.log*`
do
echo $i
c=`cat $i|awk '{print $9}' | grep 'getBookDetailForWeb'|wc -l`
echo $c
done

 
