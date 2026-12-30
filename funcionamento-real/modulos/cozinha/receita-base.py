#!/usr/bin/env python3
"""K-OMFOME cozinha receita-base: versao Python da funcao, PC/servidor."""
import json,datetime
def executar(entrada=""):
 return {"ok":True,"dona":"K-OMFOME","categoria":"cozinha","funcao":"receita-base","resultado":"receita-base: "+str(entrada),"quando":datetime.datetime.now().isoformat()}
if __name__=="__main__": print(json.dumps(executar("teste"),ensure_ascii=False))
