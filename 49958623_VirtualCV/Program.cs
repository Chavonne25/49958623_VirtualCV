var builder = WebApplication.CreateBuilder(args);

var app = builder.Build();

// Load index.html automatically
app.UseDefaultFiles();

// Allow CSS, JavaScript, images, PDFs, etc.
app.UseStaticFiles();

app.Run();
