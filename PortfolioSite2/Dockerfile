FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src

COPY ["PortfolioSite2/PortfolioSite2.csproj", "PortfolioSite2/"]
RUN dotnet restore "PortfolioSite2/PortfolioSite2.csproj"

COPY . .
WORKDIR "/src/PortfolioSite2"
RUN dotnet publish "PortfolioSite2.csproj" -c Release -o /app/publish /p:UseAppHost=false

FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS final
WORKDIR /app
EXPOSE 8080
COPY --from=build /app/publish .
ENTRYPOINT ["dotnet", "PortfolioSite2.dll"]

