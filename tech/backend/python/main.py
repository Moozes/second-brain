class Solution:
    def strStr(self, haystack: str, needle: str) -> int:
        if len(needle) > len(haystack): return -1

        res = -1
        i = 0
        j = 0
        while (i <= len(haystack) - len(needle) or j!= 0):
            if haystack[i] == needle[j]:
                if res == -1:
                    res = i
                i+=1
                j+=1
                if j == len(needle): return res
            else:
                if ( j == 0 ):
                    i += 1
                else:
                    i = res + 1
                j = 0
                res = -1

        if i > len(haystack) - len(needle) and j == 0:
            return -1

        return res