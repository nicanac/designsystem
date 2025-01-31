# Centered layout
Centered layout is the default layout for Infrabel Applications.
The navigation is in the header, and all the content is horizontally centered.
If the window is smaller than Tablet size, the header hides its inline navigation, and shows a burger icon to reveal the mobile navigation.

![infrabel-layout-centered.png](../../../screenshots/images/Items4.png)


# HTML Structure Details

```html
<body>
    <!-- Header Nav -->
    <header class="header-navigation" >
      ...
    </header>

    <!-- Mobile Nav -->
    <p-sidebar ... styleClass="mobile-navigation" >
      ...
    </p-sidebar>

    <!-- View main container -> Main + Footer -->
    <div class="main-container">

      <!-- Main -->
      <main class="main">
        <section class="section">
          <div class="container">
            ...
          </div>
        </section>
      </main>
      
      <!-- Footer -->
      <footer class="footer-navigation">
        ...
      </footer>
    </div>
</body>
```



# Pay attention to...
- add a styleClass property ".**mobile-navigation**" to _p-sidebar_ element.
- _inf-side-menu_ has a class ".**max-tablet-hidden**" (hide when screen is smaller than tablet size)
- Wrap _Main_ and _Footer_ together with **div.main-container** element


# Router Outlet

Place the _<router-outler/>_ **into the Main element**

```html
<body>
    <!-- Navigation Part -->
    ...
    
    <div class="main-container">

      <main class="main">

        <router-outlet />

      </main>
      
      <!-- Footer Part-->
      ...
    </div>
</body>
```


---

# Section and Container
Make sur each page's content is wrapped into ".**section**" and ".**container**" elements.
The role of .**section** element is for managing height and vertical spacing between content.
The role of .**container** element is for managing width and horizontal placement of content.

If your content is not too big, you'll see your content and the footer on same screen. When content grows up, the footer will be pushed outside the screen, and you'll need to scroll to reveal it.

```html
<my-component-page>

   <section class="section">
       <div class="container">

         <h1 class="title-h2">My Page title</h1>
         <!-- Place page content here -->

       </div>
   </section>

</my-component-page>
```
### Fullscreen section 
Make a fullscreen section by adding class ".**section--full**" to _section_ element.
You can also vertically center its content by adding ".**flex-center**".
```html
<my-component-page>

   <section class="section section--full flex-center">
       <div class="container">

         <!-- Place page content here -->

       </div>
   </section>

</my-component-page>
```

### Multiple sections 
You can add multiple ".**section**" into _Main_ element. Just make sure it correspond the design needs.

```html
<my-component-page>

  <my-content_#1>
   <section class="section">
       <div class="container">
        ...
       </div>
   </section>
  </my-content_#1>

  <my-content_#2>
   <section class="section">
       <div class="container">
        ...
       </div>
   </section>
  </my-content_#2>

  <my-content_#3>
   <section class="section">
       <div class="container">
        ...
       </div>
   </section>
  </my-content_#3>
  ...

</my-component-page>
```
