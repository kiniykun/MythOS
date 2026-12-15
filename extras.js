/* extras: MythOS cursor (default, can be turned off) */
(function(){
var CSS="/*MythOS light cursors*/\nhtml.wcur,html.wcur body,html.wcur *{cursor:url(\"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAACAklEQVR42u2WPYsaURSGH8eJ7ocmzLpgJDLTpQ0WQdhtU+4W8R/4BwQhdeoUQmBs8g9skyqkCKQIyEhIJWm3yFiMlrPGuerOTXMNw+BuzM4oKXzhMswwcJ7z3nvOPbDXXnv9x8qotfUg64JqagGEgIw8U5Uee9fK5fJJLpd7LaXU5vP5u/F4fAUs1bpJGyIbyz5bKpW+NpvNy1qt9nw4HF7ouv55Npv56h+5DRf+ZA8cWpYlhRBSCCE7nY40TfOnYRhnQAk4Uq5t5WxkgeMoQATCNQzjHDjdJoQOFOMAu4TQgYfrAHYFcSfALiD+CrBtiI0AhBCy1+tFIVKrjo0BYhBnwAlwGOsrG9f+vdRoNGi1Wk8KhcJb4EAloP2rC1oSy4rF4qqD6ir7TNK74E4NBgMcx8FxHEajEa7r+tPp9E2S9qxvGti2bRzHuV4sFh+Xy+W3IAh++L5/BcyAubqsZOoA3W4X27avhRC253nvVbDoEkCgAMKkbhQty5KTyUQKIWS73ZbVavV7Pp9/ATwDngIm8FiV3yPgGMjf9wxkYpfRgWman+r1+jlAv9//4rruK2XzL/UUkfkgjMwIYdKJSANywFGlUnkZhuGp53kfVKAgEnyeNOhtAKtyyilLH6hvN5H9XqQ9FWXW9IVVTa/2NIxZnupElLmlOUUnYpmW3Xut028xfXuYLrusBwAAAABJRU5ErkJggg==\") 5 10,default!important}\nhtml.wcur a,html.wcur button,html.wcur [role=button],html.wcur summary,html.wcur label,html.wcur select,html.wcur [onclick],html.wcur .dock-item,html.wcur .ctx-item,html.wcur input[type=checkbox],html.wcur input[type=radio],html.wcur input[type=range],html.wcur input[type=submit],html.wcur .pinned-item,html.wcur .drawer-item,html.wcur .icon-btn,html.wcur .ctrl-btn,html.wcur .progress-hit-area,html.wcur [style*=\"cursor:pointer\"],html.wcur [style*=\"cursor: pointer\"]{cursor:url(\"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAC7UlEQVR42u2XsU8TURzHv+89elDMFYktCDRtjE1oF1YSdkPdHBgcXNwMkdHF6G1MJg40TP4BLOogwYEQqokuDHKa0EtcdLBJaSDVnm3vuPZ+Lq/kQOGuByQO/JJfcsm7997nfr/f+77fAZd2ab0bk35uiwV9j0vvziEArnQKC9AX8D0+Pj5+UwjxlDF21bKsx9Vq9RsAB0D7rBBBvl5JpVLfNU2jlZUVSqVSP1VVzQCIAeiXkbkwE2NjY9mZmRmybZts26Z8Pk/xePwugASAKwDERaaAua57ZANVVeG67gCAqExBRw71nIpAAET0V4iFEHEPAMk0tD2F6Z5nER6xXC4HwzCeRaNRjYhKrut+7HQ6nyuVyhtZmI6Mim9EghxDZWRkZDKTyXwpFotHBsrlMgzDgGEY2NjYQKlU2qnVandM06wCsI+lJ/wJSCQSU94iPMk1TaOJiYmXAK4DUAFE/D6S+4wJABEiCpSqhYUFCCFuydpQ5HwWpgb46OjotUgkch/ADcdxikEAYrEYGGNdbYiEBWAAhKIoz+fm5u5ls1kUCoUHIY63OCbdgY0D6E+n04e51XWd8vm8bw3Ytk3pdJoATAFISqXsC1MDjIg+FAqFw2O3vLx8ITJ7YhG2Wq2HS0tLP7oQyWTSd7F6vQ4iMuXZpyCqeJKG82az+VsIUdze3r7NGItNT0/7AqytrWF9fX2nXq+/BtCUWuCcBnLaJcJarVadc17UdT0fBGJ+fh57e3svGo2GDqDlEaNQAASALMv6xTl/p+v67GkQi4uL2NzcfFupVAoAGhLgwE8JfQEkRDcSs+VyOTY0NAQAME0TW1tb0DQNq6urn/b395+02+2aDL8lw++e5S5gElIBEB0eHp4cHBx8xDnPMcZUeVV/dRzn/e7u7iu5ceM8AY5DDHi8q3Qk83wgN7U8xdcJsjh6gOiTIBH53J3fkRBOr31iLzLp7YyF5xmeBqTdSzMChOvv2T/+DQILz6X9d/YHsjt02bL1jDgAAAAASUVORK5CYII=\") 11 7,pointer!important}\nhtml.wcur input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=submit]):not([type=button]),html.wcur textarea,html.wcur [contenteditable=true]{cursor:url(\"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAA9ElEQVR42u2WoW6EQBCG/zYbDOJYjaEKsSFpJQbDCxyCYPscSPy9QxMe4F7haledwy4Cy1wCa8gmrWlNHbT0zHxqMsnMfGKSGYBhmDvzsKWIiJ6FEMHPvHPOSCnNml5i7XBr7bGu6/MwDACAMAzxHWdZdiOiJynlbTeBZVmuRVFcxnGEcy5qmiY6nU7GWmuSJHlfM/zXaK3f0jT9mOf5dWuPx3svIQuwAAuwAAtsEiCiiIgiz/MOACCEOHzlgt3/AWvtsW3bc9d1mKYJWmvkeQ4AUEqZsixf9j7Hxvf9q1IqAICqqtD3PQAgjmPzr+eYYZi/4BPnD1+3oyOsSQAAAABJRU5ErkJggg==\") 16 15,text!important}\nhtml.wcur [data-help]{cursor:url(\"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAET0lEQVR42u2WT0gcdxTHP7tOVo0a3TXZ2u7Or4WVUJFi/1hkm+0lFynk0MIGkeTkRegi3ZsHXfDSUtgeFg9WpGdTj+lFegqkgWowB3uoYpSm6piwatjMiE50xl8vv02nk/UfBHrxwY8ZGN5739/7fue9B+d2buf2P1vgFN/kGeMF1dMb+1DFkf54lQAEPUHwOB0eA6acuGpsbKw5lUp96DhOsFQqvbh+/fofgAs46ul642i+QFXRaDSiado3QNhxnB+LxeIT5ez4nb3JHzx4kOjo6Phpb2/v88XFRQDC4TCmaa4tLS3lOjs77wL7wIGKJSvd4oKu6/O5XE5ms1mp6/pqJBLpBMLARQXYX7Xg1NRU1LKsJ+Pj47K9vV0KIV6dvr4+uby8LKenp9NAsyfOawwEgVohhLRtW9q2LfP5vNR1fS0cDid9zl7HC6urq/2Tk5NSCCGTyaS8c+eOvH//vsxms1IIIdPptNzc3JwF4kATUO2h7d/yA3VeAB4Q601NTdcqgAgAIdM0f0un01IIIVdWVuT8/PzPhUIhY1mWmUwmpRBCFotFeePGjY+AK54YmlZBSP+xgYEBgNjo6OgU0FMqlRbVp33FY8B13RdDQ0NYlkUkEtlIJBI/AIGenp7HsVjsY8MwsCyL1tbWCPDMK3LtNL/lMSAcIFAoFL5OpVKdpmlW9/b2PgZ2M5mMXlNT02IYBrFYjGg0ahUKhWeeygX8QtSAS34KTqCjHqgF6pRQ3wLiuVwuVSqV1vL5vBRCyHw+L5eXl38B3gdalJ8GXDgTgAogLgMNitM6oDGTySRM01wtJ+/u7pbPnz83+vv7vwASyqdWaU47MwDbtuX4+LgfxKtKFIvFsfIf0d3dLQ3DMEdGRnqBNiAGXAJClTR3agC2bcvJyUmp6/p6OBz+DIgoEPWWZf1dVv7KyoocHh6+BXwAvKdoK9/+Nc2dCUCZjng8Pgu8ozQQtm1bCiHkzZs35dOnTx8BnwBXfdwHjmrFZ7K2trbyLTRAm5iYiAPcu3cPzxxxgJfqHJw0C461hw8fMjs7y8LCAgsLC6ytrVm7u7vflwO6rhswDIPbt2/T1dXF4OAgnjlScZZop008OjrKzMzMzsHBwbTrunO2bf+5s7PzF7CnmpIbCoUOAeLxOA0NDQSDQekZPu5Jo72iBhTPVjQa/Rb4FOhQ/3NC9fYrQKPit3FjY2Nie3v7983Nzdm5ubnvgHeVSGsqdVo/gIZy37ZtW2azWRmPx5fq6+u/VImvAkIJqlklrlPDJaQU3gS8DegKYFT1ilClThvwDaMaXdd/7erqugYwMzPzaH19vR+wgV1VbtvD6aGvtFWeDlfladcHHgEeCSCoUF5saWn5ynGcy1tbW3dVAFslf1nm27MlVdqmyqe8TblHbVQB37umQFSrWwSU875nmzlJTIEKO6U87VIa9JSxyrNQOsfd4k1vxf6tVh5R7nN7I/YPytSXruRDsv8AAAAASUVORK5CYII=\") 5 10,help!important}\nhtml.wcur :disabled{cursor:url(\"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAADt0lEQVR42u2WQUgjZxTH//NNohtTsqZmo3QPJYeohUjL0rIIVuNMKeaQQ7GHDRXaY7sVxOKh1ste4sVe9uRhqXhcqDkJemgnYqWFFauIS5HtIc2lCRPWJGOmyTSZ+XrIlzBJk0y0lL344JFD5s37ff/3vjcPuLEbe8XGXSOGsDiz0yY3/g8Awpzf3Nx8fXR01NfX1+e+uLjIB4PBM5ZUN7lxFRArSB5A7/n5+UyhUDjQNI02ez6f//nk5ORTAG4ArwHoZXHcf04ei8UGFUXZ1jSNlnd3qb60RPXZWWrMzFB9dpbqS0u0vLNDNU2j6XT6+/n5eT+A2wBuWUFY0fGxWMwTCoV+4F++HLOtroJLJNo+TL1eVKJRlFyu3xYXFz/e2NhIASgBKLOyXAmAALDncrnvHJeXn9hWVsDJMgDACIdhjI0BTmf1QUkCiccbILJ2+49DQ0OfASiYIIxWSdoCJJPJjxwOR0NyAICqgt6/DxoIgAYC0BcWUHnyBPB6wckybKurcLvdH2xtbQVZGeztcpFOtR8YGPiSxOONyQGQeBz848ct5YfTCS6RAJEkTE1NLZgAWvYC6SA/b7fbJ4gkVWUXBOiRiCWELgj1/10u13vhcPgOgB4GQLpW4Ojo6B0A9aajogjjwQNriEAA5rjJyck3AdiuqgDX09PjrtXbbJYQrDFrcR6Pp990+u4BFEXJN7ywUOgewhSXSqUuTX31LwC+XQ/4/X5jfHx8kRwfV5vQ7Qa9d69Rao4Def68Ljkny9XfRAJ0ZASGKGJ6ejrKrmHLq9hOAbq8vJwtlUq/GKJYPyWabkMrJWrzwBAEZLPZ46ZvA+22BBSAfnp6+q0hCKA+H6CqsK2sWEIAALxeGKKIvb29p+zUFQZBu52EHLs6fZlM5untUulDc3JDEECZMlBVcGdnINvb9eSVaBR/FIs7w8PD3wDIAVAA/AXg72YI3uJDRIrF4sH7oZDIT0zcIc+eVRMmEnW5ycEBuBcvqhE+HyqPHkFxOH6fm5v7OplMXgBQO41i3upzeHh4qMmyvPtuMPiGIxJ5C4OD4FQVnKoC5TLgdMIYGamW4uFDpBTlp0gk8tX+/n6aJa+dvGUJrIxno7QfwF1Jkr7IZDKHrfaBdDr96/r6+ucA3gbgB3CXxd3qdFCui32AsFney17mANC7trYW8Hg8/alU6lKSpD8lScoxmTUARSa7ZpKeXnclq0HYGIidNah5vFImcYXJXTZ1v9FJ+mvthCYnJoBr7YSvfCu+sRv7BylW08Ia582MAAAAAElFTkSuQmCC\") 15 15,not-allowed!important}\nhtml.wcur .rz.w,html.wcur .rz.e{cursor:url(\"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAADTklEQVR42u1VTUwTURD+2sWWitqAQdSaJRoUExJjRIhN9Gayd9MrCSHhYEJC49HE1AsH0xjhQIADFyRw8oBGY2C9ebCFsiHRbrp0OdCQQulh093QpVrGy9vmUX5EDnrpl0y23X3fzPfmzbwBaqihhhr+M1ynWEOn8O9iPPobAS4AbgACt26PMzoB1zFHOM8HuI+HOahTFOW+aZqLlmUtyrLcBcALoO4YXoWfSCRuWJYlW5a1uLm5+RKAj+MLf0rbmVgs9iCbzRqhUIj6+vrIMIzvAFoA+Jmjo5y4AXjy+fzo+Pg4SZJE6XSa1tbWXgO4BOACz3cftvNYLNYpiuLn3t5efzweRyAQQLlcFgCcYzup53bCn7PA3ntLpVIdAKiqip6eHuzt7T1LpVLPAZzlBBzIpLC0tPQgm80akiSRKIoUDofJtm3a3t5ObW1tLebz+W+zs7OPWSbqORFCIpG4aRjGW8MwvhqG8cO2bYpGoySKIgWDQUqn05RKpUYAXGabqXdVp940TS0UCrWqqgoA6O7u3qcwEAhgaGioMDg42DU5OZkFsAugDMBtWdaX6enpR7Is7+PE4/EKd25uDmNjYw8jkYgKoFzHC5iammosFouthULhAJkXsLOzc8E0TQ9L909W1W4iEmVZPsBxsLGxAdM00d7efh1AuroL3QB8mUzmla7rFAwGSRRFikajZNt2xUzTLKysrIwCaAXQxNWDV9f1p4VCYZ1frygKdXR0kCiKNDMzQ5qmfQDQzgr6YrUAL4BGTdPe8CImJiYok8koAB4B6GQOrlZ1hAfAeXa+bfPz8y+qgyeTyU8A7gK4zoL7D7QfK46WZDI54oiQJIlyuZzGgt8GcI3t3sfdCwLLhh/AlfX19XfhcLgSXFXVjwDuAbgF4AoT6zu0h1mvXnZE5HI5Wl5eHuOCN1YF59uwHoB/YWHhia7rpCgKra6uvgdwhwXfl7nDruJKLwPwRSKRtubm5qaBgYEfrOKLzEpHXMkCy6R3eHj4ZkNDQ3N/f7/GOsVm3F1WvOWjZoHAnauH/SZGKrHnr2NuU0eEhz3dTIDD/8X+HzuM3JwQJ81lZvsGyjHDyDkiF8dxfJxoHLs4AzdS6YSj+LTcGmqo4d/hN6aLmriwA/cxAAAAAElFTkSuQmCC\") 16 16,ew-resize!important}\nhtml.wcur .rz.n,html.wcur .rz.s{cursor:url(\"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAADeklEQVR42uVXTWjbZhh+JDmZk6UObVq2tUxJoZR2zn2IwSA+TG1g22EOhGBIwhg4hyZqd10OYcfQHnb2KQeDbzkIMpZTwJe2p3VsEIIEXjtvkXH0981R7TpvD/0UlNAudiyfZvj4bAnpfd7ne9/neQ383z9Cj8+L/B0i/30EgPje8QvOC1wqlUqXq9Xq95VK5VsASb4GAEgxJPefwROFQuFDxtizYrFIuq6T53m/5fP5GwBGAQwBSPQDxIng6+vrJMsyybJMxWKRbNv+PZfL3QZwqV8gpLcFPwXij7m5uU8AXORHIsWZ/SBj7NcwuKIolE6naXJykhRFOQZRq9UeA7gKIAVgMC4WxHK5fNOyrOPghmGQoignvsuyTEEQEIAJfhTJHor9JP0Ahnzfr+i6ToZhUBAExwCCICDDMEjXdbJt+y8A1wGM8VoQ42hDAkCbm5tfplKp78rl8mKj0aiGNxlj/+zs7PxARD9ms9lvALQjuhBfDQAYAXAFwHXHcV6EDNTr9SqATwFM8uyvAHif68I7ayDRJQNtAM3wQrvdfj4/P39NEAQ4jvMUwL8AGN8PAbTOYqHbFqHoGh8ffzI9PZ2YmJh4try8vL63t+dGgjcBvDpLloUePCDBjyQZYbIF4CUP3urk/IUeu0LiwUMm2zzrMzOPA4DwDjc86sYNpRg6I7rTqb1vdhw+K5mmmdnd3c3wdhvg18V+AxAAiLZtP3Jd9xdJkn42TfN+ZB4Q+z4PABj2fb+iqiopikKu6z4HcI3r/3CnViyeh/bt7e0bAJJEJHie96b6jo4EVVWvzs7OfsSZGOQ1JsaaueM4P1mWRZ7n/ckYc0Mp9n3f833fsyyLTNN82OlQ0g06oVQqXWo2m/empqYwMzPzcaPRSIU3Dw8PL2Sz2QuZTAYjIyMPcrncBxEW4pkHQjteWVkhWZZJVVVKp9OkKAqpqkqyLJOmaWTb9ot+zAMigOTW1tbnjDE3BBFdmqbRwcFBNZ/P3+0HgNCORzc2Nr44DULTNKrX638vLCx8DeA274jROEeyUDmHAYwVCoW7jDF3dXX1OPPFxcWvAKQByJEilOLWgAE+aFxeW1v7rFarPd7f33+ytLR0B8AtHnysUy0QehCi0IqHALzH9b/JZ4FwHmif5QuJcwAgbrfhf8AWp5kidtzqJHhcdiydsuOuhtHXUM623JQQE50AAAAASUVORK5CYII=\") 16 16,ns-resize!important}\nhtml.wcur .rz.nw,html.wcur .rz.se{cursor:url(\"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAADTUlEQVR42u1XTUgbQRT+dhOrtjE2XlIMjeChungqXkoPuSjYQHuIIIIgmEovgubiIQhKKZQgHnrNpa23kiIoNBepFPVQitScBIt4SGvdxLAQN5smazNxeuhsOv6sbdLtqT547LAz7Pvme+99Mwtc2v9uwl+spf8agMBcZC5w6ymAY+bG2FIAAgBxaWmppbu7O1AqlWyEEJHSn5smhBx2dXW9AUA4rwmE3QzA5uZme0dHx9vV1dU2TdNOTHZ2diKbzb53uVwPABwxFmgtaTEF4HA42hOJRNvY2Ni5C3Z2du4CaGQ7J4w1ywCIxWLRxr9oamrC+Pg4mpub4fF4oCjKOwBXAOhVFvPJQGYMEEIEPrimaVhcXERPTw8cDsfC4ODgEwC2U8VZdf2ZAQAhpDI3MjKCQCCA7e1tDA8Pw+123+vt7fXU0Mp/zABEUTyRz9nZ2QqIUCjkmJycjFqhA2Y1AF3XD1tbWyFJEiRJQiKReDkzM+N3Op03NjY2QAjJcTpgudkBOJLJ5JyqqnuZTGYDwO3R0dH7iqJ8ymazX9fW1sIAvABaADRcxGYtQmQDUMfarIFVu41bb7TeEesCnRMjs2/SapXQzryOPQVujnIgCIAyF1wwCc7L92+LkLKPltjuCgC+Mc+zZ4ExUAYAWZaDqqq+WFhYuAWgMRaLdSiK8iydTj+ORCJuxqK92lSdPpDOc7ssy492d3fp9PQ0TaVSh/Pz832qqn6JRqM0Ho/TZDI5x2rl6ik2rSnYTCbzNBqNUq/XS/v6+qgsy6qu69Tr9dKBgQGqKMoHAB4A1wHU8wBECwAI6+vrr4aGhvYMnQgGg85cLldZUC6XRVbMdu5ot8zqADRHIpE7+XxeDYVCFSYMBlKp1EcAnQDcAK6xjrpYiKqxWCzm9fv9rw8ODpwTExPQNA0rKyu/KppSwWznlgDw+XxD8Xj8ZjgcPj9HgmB6a7IEgK7rnyVJQn9//5k5SZJQKBT2T+kFreVSepFsN2xtbT10uVw+dn2zMdqRy+X2p6amni8vL6cBaACKTF+OrQJgYyJTz0m3nb031PI7C6yzMTFYsCIFRhBj/J0TKV6yS8zLVqcAXIXbTK7wZe4cOK71x6Qa6TY7jC7tjP0AD4VkUccz53kAAAAASUVORK5CYII=\") 16 16,nwse-resize!important}\nhtml.wcur .rz.ne,html.wcur .rz.sw{cursor:url(\"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAADM0lEQVR42u2XP0hbURTGf/eZxoaSlg5FSsIbCqUIbcElUxEyWccEiluhdonYQAYrCg4FQaKBFi2uWYpSFyehSxCCi7oVGwmIf/rnDRHlWfOnqa/J7XJjn6/W1va1S71whse5JN93zne+8x6cnf/9iH/0u/JfABCApkLYQqqoq5B2QG4B0ICmtbW1sNfrvXZwcKBJKYWUEsuyPuZyudddXV0bgAXUbEDwuMXcNM2nKysrjwzDOJL0+/10dna+7+3tDU9OTm4Dn51VcAOAt1QqbXV0dEhd17+L6elpubi42AdcAS7YiXvcAlEul18lk8lYPp8HYGJiAns1KpWKF2gGDlQrDnvnRgVES0vLkM/nG49EIiwtLWEYBoFA4PCSZVke4BzQZBOoKwAAmJubuxkMBh8MDAwwOztLNBolHo8f5mu1mnNCcBVAe3v789HR0YuNP08mk0fHRNPswpOuAxBCXDIMg2g0yvDwcHFhYeF5IBAgGAzS2tpKpVIxnSPo5hQ0ZzKZO3t7e29M01wdGRm5B7Tlcrkp0zSNfD7/ArgOXAX8SgunNqLj7kpVRQ/gBXxK6eccTlhTyq8Cn9Qk1H4FgGaz2B8BkCrXZFO5874dhAV8abRB+5m9mqb5ZHd399nMzMwNwDc/Px8yTTO9sbHxEDhvY1tTLvcJqABlR9iZ/5IGPIVC4XE2m5VjY2Nyf3//XTqdvlsul/dSqZTMZrNya2srBVxWpfc4KuYMcZqWC8C7s7MzlUgkpK7rcn19XZZKpY+N51QqJTc3N9NAi1NYp91iP1ww9Xr9SH5oaOhwzmOxWHF8fHzKwdy19a4BvkKh8LLBuLu7W+q6LhOJhKxWq3JwcPA+cAvQgUtqCoRbFQAQUn7TSiaTIRQKEY/HMQyDvr6+ZE9PT8ANpie525Hn5eVlwuEw4XCYdDp9tb+/P/anAE5ax3XLst5GIpFjk6FQiO3t7byyVtdfSoVStW91dTXh9/tvW5blURsNIYQsFosf2trangIlNedV+5534624Ya/n1Zx7FShNsbZsxlO126trLbAxqqm7TQ5//+K0Vre/C05ys/ox8dc+TMRPltHZ+e3zFUbWZ+6KqLCLAAAAAElFTkSuQmCC\") 16 16,nesw-resize!important}\nhtml.nocur,html.nocur *{cursor:auto}\n";
function on(){return !(window.sysConfig&&sysConfig.cursorOff)}
function apply(){document.documentElement.classList.toggle('wcur',on());document.documentElement.classList.toggle('nocur',!on())}
apply();
var _u=window.updateSysSetting;
window.updateSysSetting=function(k,v){_u(k,v);if(k==='cursorOff')apply()};
function inject(f){try{var d=f.contentDocument;if(!d||!d.documentElement||d.getElementById('wcur-style'))return;var s=d.createElement('style');s.id='wcur-style';s.textContent=CSS;(d.head||d.documentElement).appendChild(s)}catch(e){}
try{d.documentElement.classList.toggle('wcur',on())}catch(e){}}
setInterval(function(){apply();[].forEach.call(document.querySelectorAll('iframe'),function(f){inject(f);try{f.contentDocument.documentElement.classList.toggle('wcur',on())}catch(e){}})},700);
/* setup screen option */
new MutationObserver(function(){var c=document.getElementById('ocor');if(!c||document.getElementById('ocur'))return;
var l=document.createElement('label');l.className='otog';l.innerHTML='<span>MythOS cursor</span><input type="checkbox" id="ocur"'+(on()?' checked':'')+'><i></i>';
var r=c.nextSibling;if(r&&r.classList&&r.classList.contains('olab'))r=r.nextSibling;c.parentNode.insertBefore(l,r);l.querySelector('input').onchange=function(){updateSysSetting('cursorOff',!this.checked)}}).observe(document.documentElement,{childList:true,subtree:true});
})();

/* built-in dialogs (replace browser alert/confirm/prompt) */
(function(){
function mk(body,btns,onClose){var light=document.documentElement.classList.contains('light'),bg=light?'#f9f9f9':'#2c2c2c',fg=light?'#1a1a1a':'#fff',sub=light?'#5d5d5d':'#c8c8c8',foot=light?'#f3f3f3':'#202020',bd=light?'rgba(0,0,0,.09)':'rgba(255,255,255,.1)';
 if(!document.getElementById('osdlg-css')){var st=document.createElement('style');st.id='osdlg-css';st.textContent='@keyframes osdIn{from{opacity:0;transform:scale(.94) translateY(6px)}to{opacity:1;transform:none}}@keyframes osdFade{from{opacity:0}to{opacity:1}}.osd-b{transition:background .12s,transform .08s}.osd-b:active{transform:scale(.98)}.osd-b.s:hover{background:var(--h)!important}.osd-b.p:hover{filter:brightness(1.08)}.osd-b:focus-visible,.osd-in:focus{box-shadow:0 0 0 2px var(--accent,#0067c0)!important}';document.head.appendChild(st)}
 var ac=((window.sysConfig&&sysConfig.accent)||getComputedStyle(document.documentElement).getPropertyValue('--accent')||'#4cc2ff').trim(),ptxt='#000';try{var m=/^#?([0-9a-f]{6})$/i.exec(ac);if(m){var n=parseInt(m[1],16),L=.299*(n>>16)+.587*((n>>8)&255)+.114*(n&255);ptxt=L<150?'#fff':'#000'}}catch(e){}
 var o=document.createElement('div');o.style.cssText='position:fixed;inset:0;z-index:2147483000;background:rgba(0,0,0,'+(light?'.3':'.45')+');display:grid;place-items:center;animation:osdFade .15s ease;font:14px "Segoe UI Variable Text","Segoe UI",system-ui,sans-serif';
 var c=document.createElement('div');c.style.cssText='width:min(440px,92vw);background:'+bg+';color:'+fg+';border:1px solid '+bd+';border-radius:8px;overflow:hidden;box-shadow:0 32px 64px rgba(0,0,0,.4),0 2px 21px rgba(0,0,0,.3);animation:osdIn .18s cubic-bezier(.1,.9,.2,1);backdrop-filter:blur(30px) saturate(1.3);-webkit-backdrop-filter:blur(30px) saturate(1.3)';
 var pad=document.createElement('div');pad.style.cssText='padding:24px 24px 24px';
 if(body.title){var t=document.createElement('div');t.textContent=body.title;t.style.cssText='font:600 20px/28px "Segoe UI Variable Display","Segoe UI",system-ui,sans-serif;margin-bottom:8px';pad.appendChild(t)}
 var b=document.createElement('div');b.style.cssText='white-space:pre-wrap;word-break:break-word;line-height:20px;color:'+(body.title?sub:fg);b.textContent=body.text;pad.appendChild(b);
 var inp=null;if(body.input){inp=document.createElement('input');inp.className='osd-in';inp.value=body.def||'';inp.style.cssText='width:100%;box-sizing:border-box;height:32px;padding:0 10px;margin-top:14px;border-radius:4px;border:1px solid '+bd+';border-bottom:2px solid var(--accent,#0067c0);background:'+(light?'#fff':'rgba(255,255,255,.06)')+';color:'+fg+';font:inherit;outline:none';pad.appendChild(inp)}
 c.appendChild(pad);
 var r=document.createElement('div');r.style.cssText='display:flex;gap:8px;padding:20px 24px;background:'+foot+';border-top:1px solid '+bd;
 function close(v){o.remove();document.removeEventListener('keydown',kd,true);onClose(v,inp&&inp.value)}
 function kd(e){if(e.key==='Escape'){e.stopPropagation();close(null)}else if(e.key==='Enter'&&(inp||btns.length===1)){e.stopPropagation();e.preventDefault();close(btns[btns.length-1].v)}}
 btns.forEach(function(x){var bt=document.createElement('button');bt.textContent=x.t;bt.className='osd-b '+(x.p?'p':'s');bt.style.setProperty('--h',light?'#f6f6f6':'rgba(255,255,255,.09)');bt.style.cssText+=';flex:1;height:32px;padding:0 16px;border-radius:4px;font:inherit;cursor:pointer;outline:none;'+(x.p?'background:var(--accent,#0067c0);color:'+ptxt+';border:1px solid rgba(0,0,0,.1)':'background:'+(light?'#fdfdfd':'rgba(255,255,255,.06)')+';color:'+fg+';border:1px solid '+bd+';border-bottom-color:'+(light?'rgba(0,0,0,.16)':bd));bt.onclick=function(){close(x.v)};r.appendChild(bt)});
 c.appendChild(r);o.appendChild(c);document.body.appendChild(o);document.addEventListener('keydown',kd,true);
 (inp||r.lastChild).focus();if(inp)inp.select()}
window.OSDlg={
 alert:function(m){mk({title:'MythOS',text:String(m)},[{t:'OK',v:true,p:1}],function(){})},
 confirm:function(m,cb,yes,ttl){mk({title:ttl||({Uninstall:'Uninstall app',Delete:'Delete item'})[yes]||'Are you sure?',text:String(m)},[{t:'Cancel',v:false},{t:yes||'OK',v:true,p:1}],function(v){if(v&&cb)cb()})},
 prompt:function(m){var a=[].slice.call(arguments),cb=a.pop(),def=a[1]==null?'':a[1];mk({text:String(m),input:1,def:def},[{t:'Cancel',v:null},{t:'OK',v:'ok',p:1}],function(v,val){cb(v==='ok'?val:null)})}};
window.alert=window.OSDlg.alert;
setInterval(function(){[].forEach.call(document.querySelectorAll('iframe'),function(f){try{if(f.contentWindow.alert!==window.OSDlg.alert)f.contentWindow.alert=window.OSDlg.alert}catch(e){}})},700);
})();

/* game controllers (Bluetooth or USB) */
(function(){var cur={};
function kind(id){return/xbox|045e/i.test(id)?'Xbox':/054c|dualsense|dualshock|playstation/i.test(id)?'PlayStation':/057e|nintendo|pro controller|joy-?con/i.test(id)?'Nintendo':'Generic'}
function all(){var l=[];try{l=[].slice.call(navigator.getGamepads?navigator.getGamepads():[]).filter(Boolean)}catch(e){}return l}
window.OSControllers=function(){return all().map(function(g){return{index:g.index,name:String(g.id).replace(/\s*\((?:STANDARD|Vendor|vendor)[^)]*\)\s*/g,' ').replace(/\s+/g,' ').trim(),type:kind(g.id),buttons:g.buttons.length,axes:g.axes.length,standard:g.mapping==='standard',rumble:!!(g.vibrationActuator&&g.vibrationActuator.playEffect)}})};
window.OSControllerRumble=function(i){var g=all().filter(function(x){return x.index===i})[0];if(g&&g.vibrationActuator&&g.vibrationActuator.playEffect)g.vibrationActuator.playEffect('dual-rumble',{duration:350,strongMagnitude:1,weakMagnitude:1}).catch(function(){})};
function tell(t,m){try{if(window.showNotification)showNotification(t,m);else if(window.showToastSafe)showToastSafe(t+': '+m)}catch(e){}}
function poll(){var l=window.OSControllers(),now={};l.forEach(function(c){now[c.index]=c;if(!cur[c.index])tell('Controller connected',c.name+' ('+c.type+')')});Object.keys(cur).forEach(function(k){if(!now[k])tell('Controller disconnected',cur[k].name)});cur=now}
window.addEventListener('gamepadconnected',poll);window.addEventListener('gamepaddisconnected',poll);setInterval(poll,600);
})();
/* keep maximized windows exactly filling the screen above the taskbar.
   Runs the moment the screen size changes (full screen on/off, rotate, resize) with transitions switched off,
   so windows never lag behind, flash over the taskbar or show a gap. */
(function(){
var root=document.documentElement,raf=0,tm=0;
function dockH(){if(root.classList.contains('tb-auto'))return 0;var d=document.getElementById('dock-container'),h=Math.round(d?d.offsetHeight:48)||48;return h>90?48:h}
function fit(){var dh=dockH(),W=innerWidth,H=innerHeight-dh;[].forEach.call(document.querySelectorAll('.window.os-win.max'),function(w){var s=w.style;
 if(s.left!=='0px')s.left='0px';if(s.top!=='0px')s.top='0px';if(s.width!==W+'px')s.width=W+'px';if(s.height!==H+'px')s.height=H+'px'})}
function burst(){root.classList.add('vpchg');fit();cancelAnimationFrame(raf);raf=requestAnimationFrame(function(){fit();raf=requestAnimationFrame(fit)});
 clearTimeout(tm);tm=setTimeout(function(){fit();root.classList.remove('vpchg')},450)}
window.addEventListener('resize',burst);
['fullscreenchange','webkitfullscreenchange'].forEach(function(n){document.addEventListener(n,burst)});
window.addEventListener('orientationchange',burst);
window.mythosFitWindows=burst;
setInterval(fit,1500);
})();

/* auto-hide taskbar (right-click the taskbar > Auto-hide taskbar) */
(function(){
var root=document.documentElement,hide=0,hot=null;
function menusOpen(){return !!document.querySelector('#start-menu.open,#app-drawer[open],.flyout.open,#os-ctx:popover-open,#os-ctx.on')}
function over(){var d=document.getElementById('dock-container'),t=document.getElementById('tray');return (d&&d.matches(':hover'))||(t&&t.matches(':hover'))||(hot&&hot.matches(':hover'))}
function show(){clearTimeout(hide);root.classList.remove('tb-hide')}
function later(){clearTimeout(hide);hide=setTimeout(function(){if(!root.classList.contains('tb-auto'))return;if(over()||menusOpen()){later();return}root.classList.add('tb-hide')},450)}
function inApp(){return !!document.querySelector('.window.os-win:not(.minimized):not(.closing)')}
function want(){if(window.sysConfig&&sysConfig.tbAuto)return inApp();/* auto-hide only kicks in once an app is open; the desktop keeps its taskbar *//* macOS style: a maximized window tucks the dock away until the pointer returns to the bottom */return root.getAttribute('data-tbstyle')==='mac'&&!!document.querySelector('.window.os-win.max:not(.minimized)')}
window.applyTaskbar=function(){var on=want();root.classList.toggle('tb-auto',on);
 if(on){root.classList.add('tb-hide')}else{root.classList.remove('tb-hide')}
 if(window.mythosFitWindows)mythosFitWindows()};
function init(){hot=document.createElement('div');hot.id='tb-hot';document.body.appendChild(hot);
 hot.addEventListener('mouseenter',show);hot.addEventListener('pointerdown',show);
 ['dock-container','tray'].forEach(function(i){var el=document.getElementById(i);if(!el)return;el.addEventListener('mouseenter',show);el.addEventListener('mouseleave',later)});
 hot.addEventListener('mouseleave',later);
 document.addEventListener('pointerdown',function(){if(root.classList.contains('tb-auto'))later()},true);
 /* keep it up while Start, the app list, quick settings or a menu is open */
 setInterval(function(){if(root.classList.contains('tb-auto')&&root.classList.contains('tb-hide')&&menusOpen())show()},300);
 setInterval(function(){if(want()!==root.classList.contains('tb-auto'))applyTaskbar();if(root.classList.contains('xb-intro')&&!document.getElementById('win-xbox'))root.classList.remove('xb-intro');
 /* Xyth's performance mode hides every other app while a game runs. It must only last while Xyth is open and on screen: if Xyth is closed or minimized (even mid-game) give the other apps back, or they stay black until a reload */
 if(root.classList.contains('xb-perf')&&!document.querySelector('#win-xbox:not(.minimized):not(.closing)'))root.classList.remove('xb-perf')},300);
 applyTaskbar()}
if(document.body)init();else document.addEventListener('DOMContentLoaded',init)
})();

/* ===== lock screen v3 behaviour ===== */
(function(){
 var $=function(i){return document.getElementById(i)};
 function cfg(){try{return window.sysConfig||{}}catch(e){return{}}}
 function greet(){var h=new Date().getHours(),g=h<5?'Good night':h<12?'Good morning':h<18?'Good afternoon':'Good evening',n=cfg().userName||'';var e=$('lock-greet');if(e)e.textContent=g+(n?', '+n:'');
  var nm=$('lk-nm'),av=$('lk-av'),c=cfg();if(nm)nm.textContent=c.userName||'User';if(av){av.textContent=(c.userName||'U').charAt(0).toUpperCase();if(c.avatarImg){av.style.backgroundImage='url("'+c.avatarImg+'")';av.textContent=''}else av.style.backgroundImage=''}}
 function sec(){var e=$('lock-sec');if(e)e.style.width=((new Date().getSeconds()+1)/60*100)+'%'}
 greet();sec();setInterval(sec,1000);setInterval(greet,30000);
 /* quick launch */
 var q=$('lk-quick');
 function quick(){if(!q||q.children.length)return;var A=window.APPS||{};[['xbox','Xbox'],['music','Music'],['browser','Browser'],['customize','Customize']].forEach(function(p){var a=A[p[0]];if(!a)return;var b=document.createElement('div');b.className='lk-q';b.setAttribute('role','button');b.tabIndex=0;b.innerHTML='<img alt="" src="'+a.icon+'"><span>'+p[1]+'</span>';
   function go(ev){ev.stopPropagation();try{unlockSystem()}catch(e){}setTimeout(function(){try{openWindow(p[0])}catch(e){}},750)}
   b.onclick=go;b.onkeydown=function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();go(e)}};q.appendChild(b)})}
 quick();
 /* soft parallax on the clock */
 var ls=$('lock-screen');if(ls)ls.addEventListener('mousemove',function(e){var x=(e.clientX/innerWidth-.5)*2,y=(e.clientY/innerHeight-.5)*2,c=ls.querySelector('.lock-content');if(c){c.style.setProperty('--lpx',(x*-10).toFixed(1)+'px');c.style.setProperty('--lpy',(y*-6).toFixed(1)+'px')}});
 /* battery */
 try{if(navigator.getBattery)navigator.getBattery().then(function(b){function u(){var e=$('lk-bat');if(e)e.textContent=Math.round(b.level*100)+'%'}u();b.addEventListener('levelchange',u)}).catch(function(){})}catch(e){}
})();


/* ---------- macOS taskbar: menu bar at the top and a dock that grows under the pointer ---------- */
(function(){
 var bar=document.createElement('div');bar.id='mac-bar';bar.innerHTML='<b>MythOS</b><span id="mac-app">Desktop</span><span class="mm">File</span><span class="mm">Edit</span><span class="mm">View</span><span class="mm">Window</span><span class="mm">Help</span>';document.body.appendChild(bar);
 setInterval(function(){if(document.documentElement.getAttribute('data-tbstyle')!=='mac')return;var t='Desktop';try{var w=document.querySelector('.window.active .win-title,.os-win.active .win-title');if(w&&w.textContent.trim())t=w.textContent.trim()}catch(e){}var a=document.getElementById('mac-app');if(a&&a.textContent!==t)a.textContent=t},600);
 var dc=null;function reset(){[].forEach.call(dc.querySelectorAll('.dock-item'),function(i){i.style.transform=''})}
 document.addEventListener('mousemove',function(e){if(document.documentElement.getAttribute('data-tbstyle')!=='mac')return;dc=dc||document.getElementById('dock-container');if(!dc)return;
  var r=dc.getBoundingClientRect();if(e.clientY<r.top-30||e.clientY>r.bottom+10||e.clientX<r.left-30||e.clientX>r.right+30){if(dc._mag){dc._mag=0;reset()}return}
  dc._mag=1;[].forEach.call(dc.querySelectorAll('.dock-item'),function(i){var b=i.getBoundingClientRect(),d=Math.abs(e.clientX-(b.left+b.width/2));i.style.transform='translateY(-'+(14*Math.exp(-(d*d)/6000)).toFixed(1)+'px) scale('+(1+.3*Math.exp(-(d*d)/6000)).toFixed(3)+')'})});
})();

/* Bluetooth: tell the user when a device connects or disconnects.
   Browsers don't let a web page list every Bluetooth device nearby, so MythOS watches what it can see:
   1) devices you add in Settings > Bluetooth & devices (connect / disconnect events)
   2) headphones, speakers and mics (they appear as audio devices the moment they connect)
   3) game controllers (handled above) */
(function(){
var N=navigator,state={},busy={},tracked={};
function tell(t,m){try{if(window.showNotification)showNotification(t,m)}catch(e){}}
function nm(d){return(d&&d.name)||'Bluetooth device'}
function track(d){if(!d||tracked[d.id])return;tracked[d.id]=1;
 d.addEventListener('gattserverdisconnected',function(){if(state[d.id]){state[d.id]=0;tell('Bluetooth device disconnected',nm(d))}});
 d.addEventListener('advertisementreceived',function(){if(state[d.id]||busy[d.id]||!d.gatt)return;busy[d.id]=1;
  d.gatt.connect().then(function(){state[d.id]=1;tell('Bluetooth device connected',nm(d))}).catch(function(){}).then(function(){busy[d.id]=0})});
 if(d.watchAdvertisements)d.watchAdvertisements().catch(function(){})}
/* called by Settings right after you add a device */
window.OSBluetooth={supported:!!N.bluetooth,
 add:function(d){track(d);tell('Bluetooth device added',nm(d));if(!d||!d.gatt)return;busy[d.id]=1;
  d.gatt.connect().then(function(){state[d.id]=1;tell('Bluetooth device connected',nm(d))}).catch(function(){tell('Not connected yet','Turn on '+nm(d)+' and keep it close. MythOS will tell you when it connects.')}).then(function(){busy[d.id]=0})}};
if(N.bluetooth&&N.bluetooth.getDevices)N.bluetooth.getDevices().then(function(l){l.forEach(track)}).catch(function(){});
/* audio devices: headphones, speakers and mics show up here as soon as they connect */
if(N.mediaDevices&&N.mediaDevices.enumerateDevices&&N.mediaDevices.addEventListener){
 var known=null,KN={audiooutput:'Speaker or headphones',audioinput:'Microphone'};
 function snap(){return N.mediaDevices.enumerateDevices().then(function(l){var o={};l.forEach(function(d){if(KN[d.kind]&&d.deviceId&&d.deviceId!=='default'&&d.deviceId!=='communications')o[d.kind+':'+(d.groupId||d.deviceId)+':'+d.deviceId]={l:d.label,k:d.kind};});return o}).catch(function(){return null})}
 snap().then(function(s){known=s});
 var dt;N.mediaDevices.addEventListener('devicechange',function(){clearTimeout(dt);dt=setTimeout(function(){snap().then(function(n){if(!n||!known){known=n;return}
  Object.keys(n).forEach(function(k){if(!known[k])tell('Audio device connected',n[k].l||KN[n[k].k])});
  Object.keys(known).forEach(function(k){if(!n[k])tell('Audio device disconnected',known[k].l||KN[known[k].k])});known=n})},500)})}
})();


/* Store apps that are behind: ask the server what changed, then tell the user once per change */
(function(){var told={};
function tellUpdates(){try{if(!window.MythosApps||!MythosApps.updatable)return;var u=MythosApps.updatable().filter(function(id){var k=id+':'+(MythosApps.latestRev(id)||MythosApps.latest(id));if(told[k])return false;told[k]=1;return true});u.forEach(function(id,i){setTimeout(function(){try{showNotification('Update needed',(APPS[id]&&APPS[id].title||id)+' needs to be updated. Open the MythOS Store, then Updates, and press Update.')}catch(e){}},i*1800)})}catch(e){}}
function look(){try{if(window.MythosApps&&MythosApps.check)MythosApps.check().then(tellUpdates);else tellUpdates()}catch(e){}}
window.OSTellAppUpdates=tellUpdates;
var w=window.__osUpd||Promise.resolve();w.then(function(){setTimeout(look,9000)});
setInterval(look,3*3600*1000);window.addEventListener('online',function(){setTimeout(look,2000)})})();


/* =====================  TASKBAR SEARCH  =====================
   The search icon on the Windows taskbar swaps for a pill. Typing lists the closest app (or file) first in a panel above the bar. */
(function(){
var $=function(i){return document.getElementById(i)};
var ALIAS={explorer:'file manager explorer folders documents',settings:'preferences control panel options personalize',browser:'web internet chrome browser drift',music:'songs audio player playlist',xbox:'games gaming controller',ai:'assistant chat gpt ask',mythtv:'tv movies series shows watch',carrot:'minecraft blocks sandbox game craft dylan client',roblox:'games game blocks obby play',store:'apps download install shop',messages:'chat text sms friends',youtube:'videos watch',customize:'themes accent wallpaper'};
var panel=document.createElement('div');panel.id='tb-search-panel';panel.setAttribute('role','listbox');document.body.appendChild(panel);
var idx=null,items=[],sel=0;
function esc(t){return String(t==null?'':t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function lev(a,b){var m=a.length,n=b.length,d=[],i,j;for(i=0;i<=m;i++){d[i]=[i]}for(j=1;j<=n;j++)d[0][j]=j;for(i=1;i<=m;i++)for(j=1;j<=n;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));return d[m][n]}
function tokScore(t,name){
  if(name===t)return 100;if(name.indexOf(t)===0)return 90;
  var words=name.split(/[\s._\-\/()]+/),i;
  for(i=0;i<words.length;i++)if(words[i].indexOf(t)===0)return 75;
  if(name.indexOf(t)>-1)return 60;
  if(t.length>=3){for(i=0;i<words.length;i++){var w=words[i].slice(0,t.length+1);var dd=lev(t,words[i].slice(0,t.length));var lim=t.length>=6?2:1;if(dd<=lim&&words[i].length>=t.length-1)return 48-dd*10;if(w&&lev(t,w)<=lim)return 40-lim*5}}
  if(t.length>=2){var p=0;for(i=0;i<name.length&&p<t.length;i++)if(name[i]===t[p])p++;if(p===t.length)return 25}
  return 0}
function score(q,name,extra){
  var toks=q.split(/\s+/).filter(Boolean),n=name.toLowerCase(),tot=0,i;
  for(i=0;i<toks.length;i++){var s=tokScore(toks[i],n);if(!s&&extra)s=tokScore(toks[i],extra)*.6;if(!s)return 0;tot+=s}
  tot/=toks.length;if(n.indexOf(q)===0)tot+=6;return tot-Math.min(8,n.length*.08)}
/* files live in the Files app's saved tree */
function buildIndex(){
  var out=[],n=0;
  try{var root=JSON.parse(localStorage.getItem('win_fs_v1'));
   (function walk(node,path){if(!node||!node.c)return;Object.keys(node.c).forEach(function(k){if(++n>6000)return;var ch=node.c[k];if(!ch)return;if(!path.length&&k==='Recycle Bin')return;
     if(ch.t==='d'){out.push({type:'folder',name:k,path:path.concat(k),loc:path.join(' › ')});walk(ch,path.concat(k))}
     else if(ch.k!=='app'){out.push({type:'file',name:k,kind:ch.k,path:path,loc:path.join(' › ')})}})})(root,[])}catch(e){}
  return out}
function appList(){var a=[];try{Object.keys(APPS).forEach(function(id){var p=APPS[id];if(p.hidden)return;a.push({type:'app',id:id,name:p.title||id,icon:p.icon,extra:ALIAS[id]||''})})}catch(e){}return a}
var FOLDER='<svg viewBox="0 0 32 32"><path d="M2.5 7.5A2.5 2.5 0 0 1 5 5h7l3 3h12a2.5 2.5 0 0 1 2.5 2.5V24a2.5 2.5 0 0 1-2.5 2.5H5A2.5 2.5 0 0 1 2.5 24z" fill="#f0b429"/><path d="M2.5 12.5A2.5 2.5 0 0 1 5 10h22a2.5 2.5 0 0 1 2.5 2.5V24a2.5 2.5 0 0 1-2.5 2.5H5A2.5 2.5 0 0 1 2.5 24z" fill="#ffd45e"/></svg>';
function fileIcon(kind,nm){var col='#8a9bb5',g='<path d="M9 17h14M9 21h10" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>';
  if(kind==='image'||/\.(png|jpe?g|gif|webp|svg|bmp)$/i.test(nm)){col='#2f9e6a';g='<circle cx="20.5" cy="14.5" r="2" fill="#ffe27a"/><path d="M8 24l5-6 4 4 3-3 4 5z" fill="#fff"/>'}
  else if(kind==='video'||/\.(mp4|webm|mov|mkv)$/i.test(nm)){col='#7a4fe0';g='<path d="M13 14v9l8-4.5z" fill="#fff"/>'}
  else if(kind==='audio'||/\.(mp3|wav|ogg|flac|m4a)$/i.test(nm)){col='#e8505b';g='<path d="M14 23v-9l8-2v8" fill="none" stroke="#fff" stroke-width="1.8" stroke-linejoin="round"/><circle cx="12.5" cy="23" r="2" fill="#fff"/><circle cx="20.5" cy="21" r="2" fill="#fff"/>'}
  return '<svg viewBox="0 0 32 32"><path d="M7 3h12l7 7v17a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" fill="'+col+'"/><path d="M19 3l7 7h-5a2 2 0 0 1-2-2z" fill="rgba(255,255,255,.4)"/>'+g+'</svg>'}
function iconOf(r){return r.type==='app'?'<img src="'+esc(r.icon)+'" alt="">':r.type==='folder'?FOLDER:fileIcon(r.kind,r.name)}
function subOf(r){return r.type==='app'?'App':r.type==='folder'?('Folder'+(r.loc?' · '+esc(r.loc):'')):('File'+(r.loc?' · '+esc(r.loc):''))}
function search(q){
  q=q.trim().toLowerCase();var res=[];
  appList().forEach(function(a){var s=score(q,a.name,a.extra);if(s>0){a.s=s+8;res.push(a)}});
  (idx||[]).forEach(function(f){var s=score(q,f.name);if(s>0){f.s=s;res.push(f)}});
  res.sort(function(a,b){return b.s-a.s});return res}
function bar(){return $('dock-container')}
function place(){
  var pill=document.querySelector('#dock-search .ds-pill'),d=bar();if(!pill||!d)return;
  var r=pill.getBoundingClientRect(),dr=d.getBoundingClientRect();
  panel.style.left=Math.max(8,r.left)+'px';
  panel.style.bottom=(window.innerHeight-dr.top+10)+'px'}
function row(r,i){return '<div class="tsp-row'+(i===sel?' sel':'')+'" role="option" title="'+esc(r.name)+'" data-i="'+i+'"><div class="ic">'+iconOf(r)+'</div><div><b>'+esc(r.name)+'</b></div></div>'}
function render(q){
  items=[];
  if(!q.trim()){panel.classList.remove('open');return}
  var res=search(q).slice(0,5);
  if(!res.length){panel.innerHTML='<div class="tsp-none">No results for \u201c'+esc(q.trim())+'\u201d</div>';sel=-1}
  else{items=res;if(sel<0||sel>=items.length)sel=0;panel.innerHTML=items.map(function(r,i){return row(r,i)}).join('')}
  place();panel.classList.add('open')}
function paintSel(){Array.prototype.forEach.call(panel.querySelectorAll('.tsp-row'),function(e){e.classList.toggle('sel',+e.dataset.i===sel)});var e=panel.querySelector('.tsp-row.sel');if(e&&e.scrollIntoView)e.scrollIntoView({block:'nearest'})}
function openSearch(){
  var d=$('dock-search');if(!d||d.classList.contains('open'))return;
  try{var sm=$('start-menu');if(sm&&sm.classList.contains('open'))toggleStartMenu()}catch(e){}
  try{closeFlyouts()}catch(e){}
  idx=buildIndex();sel=0;d.classList.add('open');
  var i=$('ds-input');if(i){i.value='';setTimeout(function(){i.focus()},60)}}
function closeSearch(){
  var d=$('dock-search');if(d)d.classList.remove('open');
  var i=$('ds-input');if(i){i.value='';i.blur()}panel.classList.remove('open');items=[]}
function launch(r){
  if(!r)return;closeSearch();
  if(r.type==='app'){var w=document.getElementById('win-'+r.id);if(!w)openWindow(r.id);else if(w.classList.contains('minimized')||window.activeWindowId!==r.id)toggleApp(r.id)}
  else if(window.ExplorerHost){ExplorerHost.open(r.type==='folder'?{path:r.path}:{path:r.path,open:r.name})}}
document.addEventListener('click',function(e){
  var t=e.target,d=$('dock-search');if(!d)return;
  if(t.closest&&t.closest('#dock-search')){if(!d.classList.contains('open'))openSearch();return}
  var row=t.closest&&t.closest('#tb-search-panel .tsp-row');
  if(row){launch(items[+row.dataset.i]);return}
  if(d.classList.contains('open')&&!(t.closest&&t.closest('#tb-search-panel')))closeSearch()},true);
document.addEventListener('input',function(e){if(e.target&&e.target.id==='ds-input'){sel=0;render(e.target.value)}});
document.addEventListener('mouseover',function(e){var r=e.target.closest&&e.target.closest('#tb-search-panel .tsp-row');if(r&&+r.dataset.i!==sel){sel=+r.dataset.i;paintSel()}});
document.addEventListener('keydown',function(e){
  var d=$('dock-search');
  if(d&&!d.classList.contains('open')&&(e.key==='Enter'||e.key===' ')&&e.target.closest&&e.target.closest('#dock-search .ds-btn')){e.preventDefault();openSearch();return}
  if(!d||!d.classList.contains('open'))return;
  if(e.key==='Escape'){e.preventDefault();closeSearch()}
  else if(e.key==='ArrowDown'&&items.length){e.preventDefault();sel=(sel+1)%items.length;paintSel()}
  else if(e.key==='ArrowUp'&&items.length){e.preventDefault();sel=(sel-1+items.length)%items.length;paintSel()}
  else if(e.key==='Enter'&&items.length){e.preventDefault();launch(items[Math.max(0,sel)])}});
window.addEventListener('resize',function(){var d=$('dock-search');if(d&&d.classList.contains('open'))place()});
})();
