def largest_rectangle_area(h):
    st=[]; max_a=0; h=h+[0]
    for i,cur in enumerate(h):
        while st and cur < h[st[-1]]:
            height=h[st.pop()]
            width=i if not st else i-st[-1]-1
            max_a=max(max_a,height*width)
        st.append(i)
    return max_a

print(largest_rectangle_area([2,1,5,6,2,3]))
