# ShopTrack

A small electronics shop needs a simple tool called ShopTrack to manage their products, customers and orders.

**Why the order in index.html**
The reason of the order because type module was not used, it was because the browser loads the files in the order they were written, so this order ensures that the files will be calling the functions and varibles and data which were in the upper files. But using module, changes this.

**section of == and ===**
== performs type coercion whenever in the operands there is no null and undefined, where as in the === doesn't perform type conversion, instead it checks the equality and the datatype. Another thing on == is that it coerces the operands into numbers.
Ex: null == 0, because null is coerced into 0, this can be thought to provide true, but it is false.
