using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;


    public class getCurrency
    {
        private static char cha1;
        private static string processValue;
        public static string bathtext(string numberVar1)
        {
            string[] numberWord;
            string[] numberWord2;
            string num3 = "";

            cha1 = '.';
            numberWord = numberVar1.Split(cha1);
            cha1 = ',';
            numberWord2 = numberWord[0].Split(cha1);

            for (var i = 0; i <= numberWord2.Length - 1; i++)
                num3 = num3 + numberWord2[i];

            processValue = splitWord(num3);

            if (numberWord.Length > 1)
            {
                if (int.Parse(numberWord[1]) > 0)
                    processValue += "บาท" + splitWord(numberWord[1]) + "สตางค์";
                else
                    processValue += "บาทถ้วน";
            }
            else
                processValue += "บาทถ้วน";

            return processValue.Replace(" ", "");
        }

        public static string splitWord(string numberVar)
        {
            int i = numberVar.Length;
            var k = 0;
            var n = i;
            var m = i;
            var b = 6;

            char[] value1;
            string currencyWord = "";
            value1 = numberVar.ToCharArray();

            for (var a = 0; a <= i; a += 7)
            {
                if (n <= a + 7 && n > 0)
                {
                    b = n - 1;
                    if (i > 7)
                        k = 1;
                }
                else
                    b = 6;


                if (n > 0)
                {
                    for (var j = 0; j <= b; j++)
                    {
                        n -= 1;
                        k += 1;
                        currencyWord = getWord(value1[n].ToString(), k) + currencyWord;
                    }
                }
            }

            return currencyWord;
        }

        public static string getWord(string str1, int num1)
        {
            var value1 = txtb(num1);
            switch (str1)
            {
                case "1":
                    {
                        if (num1 == 1)
                            value1 = value1 + "เอ็ด";
                        else if (num1 > 2)
                            value1 = "หนึ่ง" + value1;
                        break;
                    }

                case "2":
                    {
                        if (num1 == 2)
                            value1 = "ยี่" + value1;
                        else
                            value1 = "สอง" + value1;
                        break;
                    }

                case "3":
                    {
                        value1 = "สาม" + value1;
                        break;
                    }

                case "4":
                    {
                        value1 = "สี่" + value1;
                        break;
                    }

                case "5":
                    {
                        value1 = "ห้า" + value1;
                        break;
                    }

                case "6":
                    {
                        value1 = "หก" + value1;
                        break;
                    }

                case "7":
                    {
                        value1 = "เจ็ด" + value1;
                        break;
                    }

                case "8":
                    {
                        value1 = "แปด" + value1;
                        break;
                    }

                case "9":
                    {
                        value1 = "เก้า" + value1;
                        break;
                    }

                default:
                    {
                        value1 = "";
                        break;
                    }
            }

            return value1;
        }
        public static string txtb(int num2)
        {
            switch (num2)
            {
                case 1:
                    {
                        return " ";
                    }

                case 2:
                    {
                        return " สิบ";
                    }

                case 3:
                    {
                        return " ร้อย";
                    }

                case 4:
                    {
                        return " พัน";
                    }

                case 5:
                    {
                        return " หมื่น";
                    }

                case 6:
                    {
                        return " แสน";
                    }

                case 7:
                    {
                        return " ล้าน";
                    }

                default:
                    {
                        return " ";
                    }
            }
        }
    }

    